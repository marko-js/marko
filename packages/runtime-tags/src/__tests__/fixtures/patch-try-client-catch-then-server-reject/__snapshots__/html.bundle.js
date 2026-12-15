// template.marko
const $setup = [[[
	"Tc",
	"a5",
	"a4"
]], ["a6"]];
_shells({
	a8: "a8;D ;<em> </em>",
	a4: "a4",
	a5: [[[["Pb", "a8"], "a3"]], ";D l%;<i> </i><!><!>"],
	a: [$setup, "; D l%;<button> </button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_value__closures = /* @__PURE__ */ new Set();
	const $count__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<i>${_text_mark($scope1_id, "a", input.label)}</i>`);
		_await($scope1_id, "b", input.value, (value) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "a", value, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</em>`);
			_scope($scope3_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 0) && $cg__input_label && _patch_subscribe($scope1_id, "a0");
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a1", 1);
		_patch_render($scope1_id, "a2", _filled_guard($scope0_reason, 0) && "^f");
		_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_value__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "a0"), _client_guard($scope0_reason, 1) && "a1"), "a3");
	}, void 0, (error) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", error.message, 1, 4, 0)}</p>`);
		_scope($scope2_id, {});
	}, 0, "a4", "a5");
	_script($scope0_id, "a6");
	_patch_let($scope0_id, "a7", count);
	_scope($scope0_id, {
		f: input.label,
		h: count,
		i: _write_if($scope0_reason, 0) && $input_label__closures,
		j: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_value__closures,
		k: $count__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 0));
}, 1);
