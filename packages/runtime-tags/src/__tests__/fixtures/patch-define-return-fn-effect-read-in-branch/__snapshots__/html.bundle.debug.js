// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<output id=out></output><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell; 0&b b ;<p></p><button class=call>call</button><pre></pre>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $sg__input_other = _server_guard($scope0_reason, 2), $sg__input_title = _server_guard($scope0_reason, 3), $fg__input_other2 = _filled_guard($scope0_reason, 2), $fg__input_title2 = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	const Make = { content: _content("__tests__/template.marko_2*content", ({ title }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_filled_guard($scope2_reason, 0) && _patch_write($scope2_id, "PatchMarkedWrite:title", title, !_server_guard($scope2_reason, 0));
		const $return = _bind_resume(() => {
			document.getElementById("out").textContent = "v:" + title;
		}, "__tests__/template.marko_2/_return", $scope2_id);
		_scope($scope2_id, { title }, "__tests__/template.marko", "2:2", { title: "2:16" });
		return $return;
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $ui__input_title = _unfilled_if($scope0_reason, 3), $fg__input_title = _filled_guard($scope0_reason, 3), $fg__input_other = _filled_guard($scope0_reason, 2);
			const title = input.other;
			$fg__input_other && _patch_write($scope1_id, "PatchMarkedWrite:title", title, !$sg__input_other);
			_html(`<p></p>${_el_mark($scope1_id, "#p/0")}`);
			_set_scope_reason(_updates_from($scope0_reason, 3) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/1", 0, $ui__input_title && 1);
			let fn = Make.content({ title: input.title });
			$fg__input_title && _patch_write($scope1_id, "PatchMarkedWrite:fn", fn, !$sg__input_title);
			$ui__input_title && _var($scope1_id, "#scopeOffset/2", $childScope, "__tests__/template.marko_1_fn#6/var");
			_patch_child_end();
			_html(`<button class=call>call</button>${_el_mark($scope1_id, "#button/3")}<pre></pre>${_el_mark($scope1_id, "#pre/4")}`);
			_script($scope1_id, "__tests__/template.marko_1_fn#6", 1, $fg__input_title);
			_script($scope1_id, "__tests__/template.marko_1_title#5", 1, $fg__input_other);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko_1_input_other#0:4/setup");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko_1_input_title#0:5/setup");
			_scope($scope1_id, {
				title,
				fn,
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/1": _existing_scope($childScope)
			}, "__tests__/template.marko", "5:2", {
				title: "6:10",
				fn: "11:9"
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	$fg__input_other2 && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_other#0:4/setup", "input_other");
	$fg__input_title2 && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_title#0:5/setup", "input_title");
	_scope($scope0_id, {
		input_other: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.other,
		input_title: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.title
	}, "__tests__/template.marko", 0, {
		input_other: ["input.other"],
		input_title: ["input.title"]
	}) || ($fg__input_other2 && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_other", input.other, !$sg__input_other), $fg__input_title2 && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !$sg__input_title));
}, 1);
