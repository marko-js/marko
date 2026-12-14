// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_2*content"
]]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"],
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell !__tests__/template.marko_3; D l%;<button> </button><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_items = _client_guard($scope0_reason, 0), $wi__input_items = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_items__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_for_of(input.items, (item) => {
			const $scope3_id = _scope_id();
			let open = true;
			_html(`<button>${_text_mark($scope3_id, "#text/1", item.id, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope3_id, "#button/0")}`);
			_if(() => {
				if (open) {
					const $scope4_id = _scope_id();
					_html(`<p>${_escape(boom("row"))}</p>`);
					_scope($scope4_id, {}, "__tests__/template.marko", "8:6");
					return 0;
				}
			}, $scope3_id, "#text/2", 1, 1, 0, 0, 1);
			_script($scope3_id, "__tests__/template.marko_3");
			_patch_let($scope3_id, "__tests__/template.marko_3_open#4/fill", open);
			_scope($scope3_id, { open }, "__tests__/template.marko", "5:4", { open: "6:10" });
		}, "id", $scope1_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_3*shell", $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_items#0:3/subscribe", $cg__input_items);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_items__closures, _scope($scope1_id, { _: $wi__input_items && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), $cg__input_items && "__tests__/template.marko_1_input_items#0:3/subscribe");
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<b>${_text_mark($scope2_id, "#text/0", err.message, 1, 4, 0)}</b>`);
		_scope($scope2_id, {}, "__tests__/template.marko", "10:4");
	}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_scope($scope0_id, { "ClosureScopes:input_items/4": $wi__input_items && _unfilled_if($scope0_reason, 0) && $input_items__closures }, "__tests__/template.marko", 0);
}, 1);
