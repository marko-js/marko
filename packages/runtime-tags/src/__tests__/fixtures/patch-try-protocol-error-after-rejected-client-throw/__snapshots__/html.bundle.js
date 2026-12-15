// template.marko
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"Tb",
	"a3",
	"a2"
]]];
_shells({
	a2: "a2",
	a3: "a3;b%;<!><!><!>",
	a: [$setup, ";b%b%;<!><!><!><!>"],
	a4: "a4;D ;<b> </b>",
	a1: "a1 !;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 2), $wg__input_title = _write_guard($scope0_reason, 2), $wi__input_title = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			let open = true;
			_if(() => {
				{
					const $scope4_id = _scope_id();
					_html(`<p>${_escape(boom("outside"))}</p>`);
					_scope($scope4_id, {});
					return 0;
				}
			}, $scope3_id, "a", 1, 1, 0, 0, 1);
			_patch_let($scope3_id, "a0", open);
			_scope($scope3_id, {});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a1"], $scope0_reason, 1);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (globalThis.__PATCH_TRY_LATER_SHOWN__) {
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "a", input.title, $wg__input_title, $scope0_reason, 2)}</b>`);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a5", $cg__input_title);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_title__closures, _scope($scope2_id, { _: $wi__input_title && _scope_with_id($scope1_id) }), $cg__input_title && "a5", $wg__input_title);
				$wg__input_title || _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", 1, 0, 1, 0, 0, ["a4"], 0, 0);
		$wi__input_title && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("caught");
	}, 0, "a2", "a3");
	_scope($scope0_id, { g: $wi__input_title && _unfilled_if($scope0_reason, 2) && $input_title__closures });
}, 1);
