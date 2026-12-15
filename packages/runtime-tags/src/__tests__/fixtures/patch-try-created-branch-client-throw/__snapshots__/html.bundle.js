// template.marko
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"Ta",
	"a4",
	"a3"
]]];
_shells({
	a3: "a3",
	a4: "a4;b%;<!><!><!>",
	a: [$setup, ";b%;<!><!><!>"],
	a2: "a2 !a0; b%;<button>toggle</button><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_show = _client_guard($scope0_reason, 0), $wg__input_show = _write_guard($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_show__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope3_id = _scope_id();
				let open = true;
				_html(`<button>toggle</button>${_el_mark($scope3_id, "a")}`);
				_if(() => {
					{
						const $scope4_id = _scope_id();
						_html(`<p>${_escape(boom("branch"))}</p>`);
						_scope($scope4_id, {});
						return 0;
					}
				}, $scope3_id, "b", 1, 1, 0, 0, 1);
				_script($scope3_id, "a0");
				_patch_let($scope3_id, "a1", open);
				_scope($scope3_id, { c: open });
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["a2"], $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a5", $cg__input_show);
		$wi__input_show && _subscribe(_unfilled_if($scope0_reason, 0) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_show && "a5", $wg__input_show);
	}, void 0, (err) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<b>${_text_mark($scope2_id, "a", err.message, 1, 4, 0)}</b>`);
		_scope($scope2_id, {});
	}, 0, "a3", "a4");
	_scope($scope0_id, { e: $wi__input_show && _unfilled_if($scope0_reason, 0) && $input_show__closures });
}, 1);
