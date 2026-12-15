// template.marko
function fail(message) {
	throw new Error(message);
}
const $setup = [[[
	"Tc",
	"a7",
	"a6"
]], ["a8"]];
_shells({
	a6: "a6 !a0",
	a7: "a7 a5;D ;<p> </p>",
	a: [$setup, "; D l%;<button class=page> </button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_error = _client_guard($scope0_reason, 0), $cg__input_label = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_error__closures = /* @__PURE__ */ new Set();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $count__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button class=page>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.error ? fail(input.error) : input.label)}</p>`);
		_unfilled_if($scope0_reason, 0) && $cg__input_error && _patch_subscribe($scope1_id, "a2");
		_unfilled_if($scope0_reason, 1) && $cg__input_label && _patch_subscribe($scope1_id, "a3");
		_patch_render($scope1_id, "a4", ((_filled_guard($scope0_reason, 0) ? " ^f" : "") + (_filled_guard($scope0_reason, 1) ? " ^g" : "")).slice(1));
		_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_error__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_error && "a2"), $cg__input_label && "a3"), "a5");
	}, void 0, (error) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		let edits = 0;
		_html(`<button class=edit>${_text_mark($scope2_id, "b", error.message, 1, 4, 0)}:${_text_mark($scope2_id, "c", edits, 2)}</button>${_el_mark($scope2_id, "a")}`);
		_script($scope2_id, "a0");
		_patch_let($scope2_id, "a1", edits);
		_scope($scope2_id, { g: edits });
	}, 0, "a6", "a7");
	_script($scope0_id, "a8");
	_patch_let($scope0_id, "a9", count);
	_scope($scope0_id, {
		f: input.error,
		g: input.label,
		h: count,
		i: _write_if($scope0_reason, 0) && $input_error__closures,
		j: _write_if($scope0_reason, 1) && $input_label__closures,
		k: $count__closures
	}) || (_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.error, !_server_guard($scope0_reason, 0)), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 1)));
}, 1);
