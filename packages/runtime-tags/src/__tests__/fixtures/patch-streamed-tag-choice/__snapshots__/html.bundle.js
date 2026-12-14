// tags/label.marko
_shells({ c: "c;D ;<p> </p>" });
var label_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "a", input.value, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_scope($scope0_id, {});
});

// tags/empty.marko
_shells({ b: "b,<b>empty</b>" });
var empty_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	_html("<b>empty</b>");
});

// template.marko
const $setup = [[[
	"Tb",
	"a6",
	"",
	"a3"
]]];
_shells({
	a5: "a5;b%;<!><!><!>",
	a6: [[[["Pa", "a5"]]], ";b%;<!><!><!>"],
	a: [$setup, ";b%b%;<!><!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_show = _client_guard($scope0_reason, 4), $wg__input_show__OR__input_message = _write_guard($scope0_reason, 1), $ui__input_show__OR__input_message = _unfilled_if($scope0_reason, 1), $wi__input_show__OR__input_message = _write_if($scope0_reason, 1), $ui__input_show__OR__input_title = _unfilled_if($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 4), $ui__input_title__OR__input_message = _unfilled_if($scope0_reason, 2), $fg__input_show = _filled_guard($scope0_reason, 4), $fg__input_title = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	const $input_show__closures = /* @__PURE__ */ new Set();
	const $input_message__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.show ? label_default : empty_default, { value: input.title }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.message, (message) => {
			const $scope2_id = _scope_id(), $ui__input_show = _unfilled_if($scope0_reason, 4), $fg__input_message = _filled_guard($scope0_reason, 6);
			$fg__input_message && $ui__input_show && _patch_write($scope2_id, "xc", message, !_server_guard($scope0_reason, 6));
			_dynamic_tag($scope2_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.show ? label_default : empty_default, { value: message }, 9, 0, 0, $wg__input_show__OR__input_message, $scope0_reason, 1);
			_unfilled_if($scope0_reason, 4) && $cg__input_show && _patch_subscribe($scope2_id, "a0");
			_patch_render($scope2_id, "a1", ((_filled_guard($scope0_reason, 4) ? " ^^e" : "") + ($fg__input_message ? " c" : "")).slice(1), $scope0_reason, 1);
			$wi__input_show__OR__input_message && _subscribe($ui__input_show && $input_show__closures, _scope($scope2_id, { c: $wi__input_show && _unfilled_if($scope0_reason, 1) && message }), $cg__input_show && "a0", $wg__input_show__OR__input_message);
		}, 1, 0, 1, 1, $scope0_reason, 6);
		_unfilled_if($scope0_reason, 6) && _patch_subscribe($scope1_id, "a2", 1);
		$wi__input_show__OR__input_message && _subscribe(_unfilled_if($scope0_reason, 6) && $input_message__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 6) && "a2", 0);
		$wi__input_show__OR__input_message && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading");
	}, void 0, "a3");
	(!$cg__input_show || !_client_guard($scope0_reason, 5)) && _patch_render($scope0_id, "a4", (($fg__input_show ? " e" : "") + ($fg__input_title ? " f" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 2) && ($ui__input_title__OR__input_message || $ui__input_show__OR__input_title || $ui__input_show__OR__input_message) && input.show,
		f: $wi__input_show && $ui__input_show__OR__input_title && input.title,
		i: $wi__input_show && ($ui__input_show__OR__input_title || $ui__input_show__OR__input_message) && $input_show__closures,
		j: _write_if($scope0_reason, 6) && $ui__input_show__OR__input_message && $input_message__closures
	}) || ($fg__input_show && $ui__input_title__OR__input_message && _patch_write($scope0_id, "xe", input.show, !_server_guard($scope0_reason, 4)), $fg__input_title && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "xf", input.title, !_server_guard($scope0_reason, 5)));
}, 1);
