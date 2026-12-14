// template.marko
const $template = "<!><!><b> </b>";
const $walks = "b%bD l";
const $setup = [[["PatchAwaitBody:#text/0", "__tests__/template.marko_1*content"]]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;D%c%;<p><!>:<!></p>",
	"__tests__/template.marko": [$setup, ";b%bD ;<!><!><b> </b>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	let p = input.promise;
	_await($scope0_id, "#text/0", p, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", x)}:${_text_mark($scope1_id, "#text/1", input.label, $wg__input_label * 2, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_label#0:5/subscribe", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, {}, "__tests__/template.marko", "2:2"), $cg__input_label && "__tests__/template.marko_1_input_label#0:5/subscribe");
	}, 1, 1, 1);
	_html(`<b>${_text_mark($scope0_id, "#text/1", input.label, $wg__input_label, $scope0_reason, 1)}</b>`);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#6/fill", p);
	_scope($scope0_id, { "ClosureScopes:input_label/7": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_label__closures }, "__tests__/template.marko", 0);
}, 1);
