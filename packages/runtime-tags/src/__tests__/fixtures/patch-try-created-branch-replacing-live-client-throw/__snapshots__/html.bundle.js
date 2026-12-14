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
	a4: "a4;b%b%;<!><!><!><!>",
	a: [$setup, ";b%;<!><!><!>"],
	a5: "a5;D ;<em> </em>",
	a2: "a2 !a0; b%;<button>toggle</button><!><!>",
	a6: "a6,<span>off</span>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 2), $wg__input_show = _write_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 1), $wi__input_show__OR__input_label = _write_if($scope0_reason, 0), $ui__input_label = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope4_id = _scope_id();
				let open = true;
				_html(`<button>toggle</button>${_el_mark($scope4_id, "a")}`);
				_if(() => {
					{
						const $scope6_id = _scope_id();
						_html(`<p>${_escape(boom("branch"))}</p>`);
						_scope($scope6_id, {});
						return 0;
					}
				}, $scope4_id, "b", 1, 1, 0, 0, 1);
				_script($scope4_id, "a0");
				_patch_let($scope4_id, "a1", open);
				_scope($scope4_id, { c: open });
				return 0;
			} else {
				const $scope5_id = _scope_id();
				_html("<span>off</span>");
				$wi__input_show && _scope($scope5_id, {});
				return 1;
			}
		}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["a2", "a6"], $scope0_reason, 1);
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_html(`<em>${_text_mark($scope2_id, "a", input.label, $wg__input_label, $scope0_reason, 2)}</em>`);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a7", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, { _: $wi__input_show__OR__input_label && _scope_with_id($scope1_id) }), $cg__input_label && "a7", $wg__input_label);
				$wg__input_label || _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "b", 1, $wg__input_show, 1, 0, 0, ["a5"], $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a8", $cg__input_show);
		$wi__input_show__OR__input_label && _subscribe(_unfilled_if($scope0_reason, 1) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_show && "a8", $wg__input_show);
		$wg__input_show || $wi__input_show__OR__input_label && _resume_branch($scope1_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<b>${_text_mark($scope3_id, "a", err.message, 1, 4, 0)}</b>`);
		_scope($scope3_id, {});
	}, 0, "a3", "a4");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || $ui__input_label) && input.label,
		g: _write_if($scope0_reason, 2) && ($ui__input_label || $ui__input_show) && $input_label__closures,
		f: $wi__input_show && $ui__input_show && $input_show__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2)) && $cg__input_show && _patch_subscribers($scope0_id, "a9", "e");
}, 1);
