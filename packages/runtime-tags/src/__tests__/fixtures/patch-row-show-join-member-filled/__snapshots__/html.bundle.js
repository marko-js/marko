// template.marko
const $setup = [[[
	"Tb",
	"a2",
	"",
	"a5"
]]];
_shells({
	a2: "a2;D ;<p> </p>",
	a: [$setup, ";b%b%;<!><!><!><!>"],
	a1: "a1; ;<div>shown</div>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items__OR__input_id = _write_guard($scope0_reason, 0), $wi__input_id = _write_if($scope0_reason, 2), $cg__input_id = _client_guard($scope0_reason, 2), $wg__input_id = _write_guard($scope0_reason, 2), $fg__input_id = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_id__closures = /* @__PURE__ */ new Set();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 1);
		$fg__input_items && _unfilled_if($scope0_reason, 2) && _patch_write($scope1_id, "xd", item?.on, !_server_guard($scope0_reason, 1));
		_html("<div>");
		const $show = item.on ? input.id : "";
		_show_start($show, $wg__input_items__OR__input_id, $wg__input_items__OR__input_id, "</div>");
		_html("shown");
		_show_end($scope1_id, "a", $show, $wg__input_items__OR__input_id, $wg__input_items__OR__input_id, "</div>", 0, 1, $scope0_reason, 0);
		_patch_render($scope1_id, "a0", ((_filled_guard($scope0_reason, 2) ? " ^f" : "") + ($fg__input_items ? " d" : "")).slice(1), $scope0_reason, 0);
		_scope($scope1_id, {
			d: $wi__input_id && _unfilled_if($scope0_reason, 0) && item?.on,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
		});
	}, "k", $scope0_id, "a", 1, 1, 1, 0, 0, "a1", $scope0_reason, 1);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "a", input.id, $wg__input_id, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "a4", $cg__input_id);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_id__closures, _scope($scope3_id, {
			_: $wi__input_id && _scope_with_id($scope0_id),
			Cg: $wi__input_id && 1
		}), $cg__input_id && "a4", $wg__input_id);
		$wg__input_id || _resume_branch($scope3_id);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`loading ${_text_mark($scope2_id, "a", input.id, $wg__input_id * 2)}`);
		$cg__input_id && _patch_render($scope2_id, "a3");
		_subscribe($wi__input_id && $input_id__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), $cg__input_id && "a3", $wg__input_id);
	}, void 0, "a5");
	$fg__input_id && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a7", "f");
	_scope($scope0_id, {
		f: input.id,
		g: $wi__input_id && $input_id__closures
	}) || $fg__input_id && _patch_write($scope0_id, "xf", input.id, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a6", "f");
}, 1);
