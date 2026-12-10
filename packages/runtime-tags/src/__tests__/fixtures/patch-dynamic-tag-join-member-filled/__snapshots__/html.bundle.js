// tags/one.marko
_shells({ b: "b;Db%;<i>one <!></i>" });
var one_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<i>one ${_text_mark($scope0_id, "a", input.id, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</i>`);
	_scope($scope0_id, {});
});

// tags/two.marko
_shells({ c: "c;Db%;<b>two <!></b>" });
var two_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<b>two ${_text_mark($scope0_id, "a", input.id, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</b>`);
	_scope($scope0_id, {});
});

// template.marko
const $setup = [[[
	"Tb",
	"a5",
	"",
	"a2"
]]];
_shells({
	a5: "a5;D ;<p> </p>",
	a: [$setup, ";b%b%;<!><!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_id = _write_guard($scope0_reason, 2), $cg__input_id = _client_guard($scope0_reason, 2), $wi__input_id = _write_if($scope0_reason, 2), $fg__input_which = _filled_guard($scope0_reason, 1), $fg__input_id = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_id__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.which ? one_default : two_default, { id: input.id }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.id, $wg__input_id, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a1", $cg__input_id);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_id__closures, _scope($scope2_id, {
			_: $wi__input_id && _scope_with_id($scope0_id),
			Ch: $wi__input_id && 1
		}), $cg__input_id && "a1", $wg__input_id);
		$wg__input_id || _resume_branch($scope2_id);
	}, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`loading ${_text_mark($scope1_id, "a", input.id, $wg__input_id * 2)}`);
		$cg__input_id && _patch_render($scope1_id, "a0");
		_subscribe($wi__input_id && $input_id__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a0", $wg__input_id);
	}, void 0, "a2");
	(!_client_guard($scope0_reason, 1) || !$cg__input_id) && _patch_render($scope0_id, "a4", (($fg__input_which ? " e" : "") + ($fg__input_id ? " f" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		e: $wi__input_id && _unfilled_if($scope0_reason, 0) && input.which,
		f: input.id,
		h: $wi__input_id && $input_id__closures
	}) || ($fg__input_which && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.which, !_server_guard($scope0_reason, 1)), $fg__input_id && _patch_write($scope0_id, "xf", input.id, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a3", "f"));
}, 1);
