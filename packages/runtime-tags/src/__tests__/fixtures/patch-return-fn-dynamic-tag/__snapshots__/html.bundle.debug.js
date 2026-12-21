// tags/first.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = [[]];
_shells({ "__tests__/tags/first.marko": "^__tests__/tags/first.marko," });
var first_default = _template("__tests__/tags/first.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0));
	const $return = _bind_resume(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "__tests__/tags/first.marko/fn/$_return#0", $scope0_id);
	_scope($scope0_id, { input_title: input.title }, "__tests__/tags/first.marko", 0, { input_title: ["input.title"] });
	return $return;
});

// tags/second.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = [[]];
_shells({ "__tests__/tags/second.marko": "^__tests__/tags/second.marko," });
var second_default = _template("__tests__/tags/second.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0));
	const $return = _bind_resume(() => {
		document.getElementById("out").textContent = "w:" + input.title;
	}, "__tests__/tags/second.marko/fn/$_return#0", $scope0_id);
	_scope($scope0_id, { input_title: input.title }, "__tests__/tags/second.marko", 0, { input_title: ["input.title"] });
	return $return;
});

// template.marko
const $template = "<output id=out></output><!><button class=call>call</button>";
const $walks = "b1b b";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;b1b ;<output id=out></output><!><button class=call>call</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_which__OR__input_title = _unfilled_if($scope0_reason, 0), $fg__input_which = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	const $inputwhichFirstSecond_scope = _peek_scope_id();
	let fn = _dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.which ? first_default : second_default, { title: input.title }, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, 1);
	_var($scope0_id, "#scopeOffset/1", $inputwhichFirstSecond_scope, "__tests__/template.marko/var/fn#0");
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_which+input_title#2", (($fg__input_which ? " input_which" : "") + ($fg__input_title ? " input_title" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_which: _write_if($scope0_reason, 2) && $ui__input_which__OR__input_title && input.which,
		input_title: _write_if($scope0_reason, 1) && $ui__input_which__OR__input_title && input.title,
		fn
	}, "__tests__/template.marko", 0, {
		input_which: ["input.which"],
		input_title: ["input.title"],
		fn: "4:34"
	}) || ($fg__input_which && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_which", input.which, !_server_guard($scope0_reason, 1)), $fg__input_title && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 2)), _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:fn", fn, !_server_guard($scope0_reason, 0)));
}, 1);
