// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
function lookup(value) {
	if (!value) throw new Error("missing");
	return "from-server-" + value;
}
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_2*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;E ;<article data-origin=from-shell><strong> </strong></article>",
	"__tests__/template.marko": [$setup, "; D l%;<button> </button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_value = _client_guard($scope0_reason, 0), $wg__input_value = _write_guard($scope0_reason, 0), $wi__input_value = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_value__closures = new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<article data-origin=from-shell><strong>${_text_mark($scope1_id, "#text/0", lookup(input.value), $wg__input_value, $scope0_reason, 0)}</strong></article>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_value#0:5/subscribe", $cg__input_value);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_value__closures, _scope($scope1_id, { _: $wi__input_value && _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:2"), $cg__input_value && "__tests__/template.marko_1_input_value#0:5/subscribe", $wg__input_value);
		$wg__input_value || _resume_branch($scope1_id);
	}, void 0, (e) => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", e.message, 1, 4, 0)}</p>`);
		_scope($scope2_id, {}, "__tests__/template.marko", "9:4");
	}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#6/fill", count);
	_scope($scope0_id, {
		count,
		"ClosureScopes:input_value/7": $wi__input_value && _unfilled_if($scope0_reason, 0) && $input_value__closures
	}, "__tests__/template.marko", 0, { count: "5:6" });
}, 1);
