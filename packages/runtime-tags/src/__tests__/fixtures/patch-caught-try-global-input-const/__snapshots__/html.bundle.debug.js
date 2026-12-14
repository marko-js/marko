// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_2*content"
]]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;D ;<p> </p>",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_suffix = _updates_from($scope0_reason, 0), $ui__input_suffix = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $text__closures = new Set();
	const $global$1 = $global();
	const filters = $global$1.data.filters;
	const text = filters.label + input.suffix;
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", filters.fail ? boom() : "ok", 1, 4, 0)}</p>`);
		_unfilled_if() && _patch_subscribe($scope1_id, "__tests__/template.marko_1_filters_fail#0:7/subscribe", 0, 1);
		_scope($scope1_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2");
	}, void 0, () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<div><button>${_text_mark($scope2_id, "#text/0", text, 1, (2 | $uf__input_suffix) << 1, 0)}</button></div>`);
		_unfilled_if((2 | $uf__input_suffix) << 1, 0) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_text#0:8/subscribe", _client_guard((2 | $uf__input_suffix) << 1, 0));
		_subscribe(_unfilled_if((2 | $uf__input_suffix) << 1, 0) && $text__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "8:4"), _client_guard((2 | $uf__input_suffix) << 1, 0) && "__tests__/template.marko_2_text#0:8/subscribe");
	}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_fill_global_subscribe("__tests__/template.marko_0_$global_data#7", $scope0_id);
	_patch_render($scope0_id, "__tests__/template.marko_0_input_suffix#3_filters_label#5/setup", "filters_label", (2 | $uf__input_suffix) << 1, 0);
	_scope($scope0_id, {
		input_suffix: ($ui__input_suffix || _unfilled_if()) && input.suffix,
		filters_label: $ui__input_suffix && filters?.label,
		text,
		"ClosureScopes:text/10": ($scope0_page || _write_if($scope0_reason, 0)) && $text__closures
	}, "__tests__/template.marko", 0, {
		input_suffix: ["input.suffix"],
		filters_label: ["filters.label", "4:8"],
		text: "5:8"
	}) || ($ui__input_suffix && _patch_write($scope0_id, "PatchMarkedWrite:filters_label", filters?.label), _filled_guard((2 | $uf__input_suffix) << 1, 0) && _patch_write($scope0_id, "PatchMarkedWrite:text", text, !_server_guard((2 | $uf__input_suffix) << 1, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_text#8/subscribers", "text"));
}, 1);
