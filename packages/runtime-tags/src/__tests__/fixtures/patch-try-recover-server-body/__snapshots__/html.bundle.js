// template.marko
function lookup(value) {
	if (!value) throw new Error("missing");
	return "from-server-" + value;
}
const $setup = [[[
	"Tc",
	"a2",
	"a1"
]], ["a3"]];
_shells({
	a1: "a1",
	a2: "a2;E ;<article data-origin=from-shell><strong> </strong></article>",
	a: [$setup, "; D l%;<button> </button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_value = _client_guard($scope0_reason, 0), $wg__input_value = _write_guard($scope0_reason, 0), $wi__input_value = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_value__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<article data-origin=from-shell><strong>${_text_mark($scope1_id, "a", lookup(input.value), $wg__input_value, $scope0_reason, 0)}</strong></article>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a0", $cg__input_value);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_value__closures, _scope($scope1_id, { _: $wi__input_value && _scope_with_id($scope0_id) }), $cg__input_value && "a0", $wg__input_value);
		$wg__input_value || _resume_branch($scope1_id);
	}, void 0, (e) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", e.message, 1, 4, 0)}</p>`);
		_scope($scope2_id, {});
	}, 0, "a1", "a2");
	_script($scope0_id, "a3");
	_patch_let($scope0_id, "a4", count);
	_scope($scope0_id, {
		g: count,
		h: $wi__input_value && _unfilled_if($scope0_reason, 0) && $input_value__closures
	});
}, 1);
