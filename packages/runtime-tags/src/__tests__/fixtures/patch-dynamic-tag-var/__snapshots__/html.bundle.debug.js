// tags/one.marko
const $template$2 = "<i>one</i>";
const $walks$2 = "b";
const $setup$2 = [[]];
_shells({ "__tests__/tags/one.marko": "^__tests__/tags/one.marko,<i>one</i>" });
var one_default = _template("__tests__/tags/one.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<i>one</i>");
	const $return = input.a + "!";
	return $return;
});

// tags/two.marko
const $template$1 = "<b>two</b>";
const $walks$1 = "b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/two.marko": "^__tests__/tags/two.marko,<b>two</b>" });
var two_default = _template("__tests__/tags/two.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<b>two</b>");
	const $return = input.a + "?";
	return $return;
});

// template.marko
const $template = "<!><!><p> </p>";
const $walks = "b1bD l";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko;b1bD ;<!><!><p> </p>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_which__OR__input_a = _unfilled_if($scope0_reason, 0), $fg__input_which = _filled_guard($scope0_reason, 1), $fg__input_a = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $inputwhichonetwo_scope = _peek_scope_id();
	let x = _dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.which ? one_default : two_default, { a: input.a }, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, 1);
	_var($scope0_id, "#scopeOffset/1", $inputwhichonetwo_scope, "__tests__/template.marko/var/x#0");
	_html(`<p>${_text_mark($scope0_id, "#text/2", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_which+input_a#1", (($fg__input_which ? " input_which" : "") + ($fg__input_a ? " input_a" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_which: _write_if($scope0_reason, 2) && $ui__input_which__OR__input_a && input.which,
		input_a: _write_if($scope0_reason, 1) && $ui__input_which__OR__input_a && input.a
	}, "__tests__/template.marko", 0, {
		input_which: ["input.which"],
		input_a: ["input.a"]
	}) || ($fg__input_which && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_which", input.which, !_server_guard($scope0_reason, 1)), $fg__input_a && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 2)));
}, 1);
