// template.marko
const $template = "<output id=out></output><button class=call>call</button><pre></pre>";
const $walks = "0&b b b";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko;0&b b ;<output id=out></output><button class=call>call</button><pre></pre>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_title = _unfilled_if($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	const Make = { content: _content("__tests__/template.marko/content#3", ({ title }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_filled_guard($scope1_reason, 0) && _patch_write($scope1_id, "PatchMarkedWrite:title", title, !_server_guard($scope1_reason, 0));
		const $return = _bind_resume(() => {
			document.getElementById("out").textContent = "v:" + title;
		}, "__tests__/template.marko/fn/$_return#0", $scope1_id);
		_scope($scope1_id, { title }, "__tests__/template.marko", "2:2", { title: "2:16" });
		return $return;
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0, $ui__input_title && 1);
	let fn = Make.content({ title: input.title });
	$ui__input_title && _var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/fn#1");
	_patch_child_end();
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "#button/2")}<pre></pre>${_el_mark($scope0_id, "#pre/3")}`);
	_script($scope0_id, "__tests__/template.marko/effect/fn#2", 1, $fg__input_title);
	_scope($scope0_id, {
		fn,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { fn: "5:7" }) || $fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:fn", fn, !_server_guard($scope0_reason, 0));
}, 1);
