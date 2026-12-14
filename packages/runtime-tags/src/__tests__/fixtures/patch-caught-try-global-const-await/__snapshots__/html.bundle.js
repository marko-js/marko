// template.marko
function boom() {
	throw new Error("boom");
}
const $setup = [[[
	"Ta",
	"a4",
	"a3"
]]];
_shells({
	a4: "a4;D ;<p> </p>",
	a8: "a8;E%b%;<div><button><!><!></button></div>",
	a3: [[[["Pa", "a8"]]]],
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_p__closures = /* @__PURE__ */ new Set();
	const filters = $global().data.filters;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "a", filters.fail ? boom() : "ok", 1, 4, 0)}</p>`);
		_unfilled_if() && _patch_subscribe($scope3_id, "a2", 0, 1);
		_scope($scope3_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) });
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.p, (v) => {
			const $scope2_id = _scope_id();
			_html(`<div><button>${_text_mark($scope2_id, "a", v, _write_guard($scope0_reason, 0), $scope0_reason, 0)}${_text_mark($scope2_id, "b", filters.label, 2, 4, 0)}</button></div>`);
			_unfilled_if() && _patch_subscribe($scope2_id, "a0", 0, 1);
			_scope($scope2_id, {});
		}, 1, 0, 0, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a1", 1);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "a1", 0);
		_resume_branch($scope1_id);
	}, 0, "a3", "a4");
	_fill_global_subscribe("a5", $scope0_id);
	_scope($scope0_id, {
		d: input.p,
		f: filters?.label,
		h: _write_if($scope0_reason, 0) && $input_p__closures
	}) || (_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.p, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a6", "d"), _patch_write($scope0_id, "xf", filters?.label) && _patch_subscribers($scope0_id, "a7", "f"));
}, 1);
