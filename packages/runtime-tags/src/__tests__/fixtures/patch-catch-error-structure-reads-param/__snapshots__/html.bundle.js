// template.marko
function boom(error) {
	throw error;
}
const $setup = [[[
	"Ta",
	"a3",
	"a4"
]]];
_shells({
	a3: "a3;D ;<p> </p>",
	a4: "a4",
	a: [$setup, ";b%;<!><!><!>"],
	a2: "a2;D ;<b> </b>",
	a5: "a5;D ;<i> </i>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0), $cg__input_error = _client_guard($scope0_reason, 1), $wg__input_error = _write_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 0), $wi__input_error = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_error__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html(`<p>${_text_mark($scope4_id, "a", input.error ? boom(input.error) : "ok", $wg__input_error, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope4_id, "a6", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_error__closures, _scope($scope4_id, { _: $wi__input_error && _scope_with_id($scope0_id) }), $cg__input_error && "a6", $wg__input_error);
		$wg__input_error || _resume_branch($scope4_id);
	}, void 0, (err) => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (err.status === 404) {
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "a", input.label, $wg__input_label, $scope0_reason, 0)}</b>`);
				_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a0", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_label && "a0", $wg__input_label);
				$wg__input_label || _resume_branch($scope2_id);
				return 0;
			} else {
				const $scope3_id = _scope_id();
				_html(`<i>${_text_mark($scope3_id, "a", input.label, $wg__input_label, $scope0_reason, 0)}</i>`);
				_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope3_id, "a1", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope3_id, {
					_: _scope_with_id($scope1_id),
					Cf: $wi__input_label && 1
				}), $cg__input_label && "a1", $wg__input_label);
				$wg__input_label || _resume_branch($scope3_id);
				return 1;
			}
		}, $scope1_id, "a", 1, _write_guard($scope1_reason, 0), 1, 0, 0, ["a2", "a5"]);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, 0, "a4", "a3");
	_scope($scope0_id, {
		d: input.label,
		f: $wi__input_label && $input_label__closures,
		g: $wi__input_error && _unfilled_if($scope0_reason, 1) && $input_error__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a7", "d");
}, 1);
