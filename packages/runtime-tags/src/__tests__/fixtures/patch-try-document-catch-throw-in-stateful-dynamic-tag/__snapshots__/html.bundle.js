// template.marko
function len(data) {
	return data.label.length;
}
const $setup = [[[
	"Tb",
	"a8",
	"a4"
]], ["a5"]];
_shells({
	a4: "a4",
	a8: "a8 a3 a9;b%;<!><!><!>",
	a: [$setup, "; b%;<button>toggle</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_data = _client_guard($scope0_reason, 0), $wg__input_data = _write_guard($scope0_reason, 0), $wi__input_data = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_data__closures = /* @__PURE__ */ new Set();
	const $full__closures = /* @__PURE__ */ new Set();
	const Full = { content: _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<p>${_text_mark($scope1_id, "a", len(input.data), $wg__input_data)}</p>`);
		$cg__input_data && _patch_render($scope1_id, "a1");
		_subscribe($wi__input_data && $input_data__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_data && "a1", $wg__input_data);
	}, $scope0_id) };
	const Short = { content: _content_resume("a2", () => {
		_scope_id();
		_scope_reason();
		_html("<p>short</p>");
	}, $scope0_id) };
	let full = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_dynamic_tag($scope2_id, "a", Full, {});
		_subscribe($full__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), "a3");
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("caught");
	}, 0, "a4");
	_script($scope0_id, "a5");
	_patch_write($scope0_id, "wf", Full, 1);
	_patch_write($scope0_id, "wg", Short, 1);
	_patch_let($scope0_id, "a7", full);
	_scope($scope0_id, {
		e: input.data,
		f: Full,
		g: Short,
		h: full,
		i: $wi__input_data && $input_data__closures,
		l: $full__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.data, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a6", "e");
}, 1);
