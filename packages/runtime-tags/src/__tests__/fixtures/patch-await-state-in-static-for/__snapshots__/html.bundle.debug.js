// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const ITEMS = [1];
const $setup = [[]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D%c%c%;<b><!> <!> <!></b>",
	"__tests__/template.marko": "__tests__/template.marko !;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"], "__tests__/template.marko_1_p#0:4/setup"]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	let p = Promise.resolve("x");
	_for_of(ITEMS, (i) => {
		const $scope1_id = _scope_id();
		$input_label__closures ||= new Set();
		_await($scope1_id, "#text/0", p, (x) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "#text/0", x)} ${_text_mark($scope2_id, "#text/1", i, 0, 0, 0)} ${_text_mark($scope2_id, "#text/2", input.label, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</b>`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_label#0:3/subscribe", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope2_id, {}, "__tests__/template.marko", "4:4"), $cg__input_label && "__tests__/template.marko_2_input_label#0:3/subscribe");
		}, 1, 1);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2");
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", 0, 0);
	_patch_let($scope0_id, "__tests__/template.marko_0_p#4/fill", p);
	_scope($scope0_id, { "ClosureScopes:input_label/5": _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_label__closures }, "__tests__/template.marko", 0);
}, 1);
