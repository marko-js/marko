// template.marko
const $setup = [[[
	"Tc",
	"a6",
	"",
	"a1"
]], ["a2"]];
_shells({
	a5: "a5;D ;<span> </span>",
	a6: [[[["Pa", "a5"]]], ";b%;<!><!><!>"],
	a: [$setup, "; D lD%;<button> </button><main><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}<main>`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "a", resolveAfter("hi", 3), (v) => {
			const $scope3_id = _scope_id();
			_html(`<span>${_text_mark($scope3_id, "a", v, 0, 0, 0)}</span>`);
			_scope($scope3_id, {});
		}, 1, 0, 1, 0, 0, 0);
	}, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "a", input.label, $wg__input_label)}</em>`);
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a0");
		_subscribe($wi__input_label && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a0", $wg__input_label);
	}, void 0, "a1");
	_html("</main>");
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a4", count);
	_scope($scope0_id, {
		f: input.label,
		g: count,
		h: $wi__input_label && $input_label__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a3", "f");
}, 1);
