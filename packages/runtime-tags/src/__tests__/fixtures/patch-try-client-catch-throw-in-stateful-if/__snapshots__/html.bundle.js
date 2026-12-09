// template.marko
function len(data) {
	return data.label.length;
}
const $setup = [[[
	"Tb",
	"a6",
	"a2"
]], ["a3"]];
_shells({
	a2: "a2",
	a6: "a6 a1;b%;<!><!><!>",
	a: [$setup, "; b%;<button>toggle</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_data = _client_guard($scope0_reason, 0), $wg__input_data = _write_guard($scope0_reason, 0), $wi__input_data = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_data__closures = /* @__PURE__ */ new Set();
	const $open__closures = /* @__PURE__ */ new Set();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			{
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "a", len(input.data), $wg__input_data)}</p>`);
				$cg__input_data && _patch_render($scope2_id, "a0");
				_subscribe($wi__input_data && $input_data__closures, _scope($scope2_id, {}), $cg__input_data && "a0", $wg__input_data);
				return 0;
			}
		}, $scope1_id, "a", 1, 1, 0, 0, 1);
		_subscribe($open__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a1");
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("caught");
	}, 0, "a2");
	_script($scope0_id, "a3");
	_patch_let($scope0_id, "a5", open);
	_scope($scope0_id, {
		e: input.data,
		f: open,
		g: $wi__input_data && $input_data__closures,
		h: $open__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.data, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a4", "e");
}, 1);
