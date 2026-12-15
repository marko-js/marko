// template.marko
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"Ta",
	"a5",
	"a3"
], [
	"Tb",
	"a4",
	"a2"
]]];
_shells({
	a2: "a2",
	a3: "a3",
	a4: "a4;b%;<!><!><!>",
	a5: "a5;b%;<!><!><!>",
	a: [$setup, ";b%b%;<!><!><!><!>"],
	a6: "a6;D ;<b> </b>",
	a1: "a1 !;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_show = _client_guard($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 1), $cg__input_title = _client_guard($scope0_reason, 2), $wg__input_title = _write_guard($scope0_reason, 2), $wi__input_title = _write_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_show__closures = /* @__PURE__ */ new Set();
	const $input_title__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope5_id = _scope_id();
				let open = true;
				_if(() => {
					{
						const $scope6_id = _scope_id();
						_html(`<p>${_escape(boom("branch"))}</p>`);
						_scope($scope6_id, {});
						return 0;
					}
				}, $scope5_id, "a", 1, 1, 0, 0, 1);
				_patch_let($scope5_id, "a0", open);
				_scope($scope5_id, {});
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["a1"], $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a7", $cg__input_show);
		$wi__input_show && _subscribe(_unfilled_if($scope0_reason, 1) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_show && "a7", $wg__input_show);
	}, void 0, (err) => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html(`<i>${_text_mark($scope4_id, "a", err.message, 1, 4, 0)}</i>`);
		_scope($scope4_id, {});
	}, 0, "a3", "a5");
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_if(() => {
			if (globalThis.__PATCH_TRY_THROW_SHOWN__) {
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "a", input.title, $wg__input_title, $scope0_reason, 2)}</b>`);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "a8", $cg__input_title);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_title__closures, _scope($scope3_id, { _: $wi__input_title && _scope_with_id($scope2_id) }), $cg__input_title && "a8", $wg__input_title);
				$wg__input_title || _resume_branch($scope3_id);
				return 0;
			}
		}, $scope2_id, "a", 1, 0, 1, 0, 0, ["a6"], 0, 0);
		$wi__input_title && _scope($scope2_id, { _: _scope_with_id($scope0_id) });
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("caught");
	}, 0, "a2", "a4");
	_scope($scope0_id, {
		g: $wi__input_show && _unfilled_if($scope0_reason, 1) && $input_show__closures,
		h: $wi__input_title && _unfilled_if($scope0_reason, 2) && $input_title__closures
	});
}, 1);
