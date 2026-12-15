// template.marko
function boom() {
	throw new Error("boom");
}
const $setup = [[[
	"Ta",
	"a3",
	"a2"
]]];
_shells({
	a3: "a3;D ;<p> </p>",
	a2: "a2",
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const label = $global$1.label;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", $global$1.fail ? boom() : "ok", 1, 4, 0)}</p>`);
		_fill_global_subscribe("a1", $scope2_id);
		_scope($scope2_id, {});
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<div><button>${_text_mark($scope1_id, "a", label, 1, 4, 0)}</button></div>`);
		_unfilled_if() && _patch_subscribe($scope1_id, "a0", 0, 1);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, 0, "a2", "a3");
	_fill_global_subscribe("a4", $scope0_id);
	_scope($scope0_id, { b: label }) || _patch_write($scope0_id, "xb", label) && _patch_subscribers($scope0_id, "a5", "b");
}, 1);
