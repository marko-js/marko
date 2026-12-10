// tags/text-area.marko
const $template = "<div><textarea></textarea><!></div>";
const $walks = "D b%l";
const $setup$1 = [[]];
_shells({
	b: "b;D b%;<div><textarea></textarea><!></div>",
	b2: "b2;D%b%;<div><!><!></div>",
	b1: "b1;D ;<span> </span>"
});
var text_area_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_error = _client_guard($scope0_reason, 3), $wg__input_error = _write_guard($scope0_reason, 3), $wi__input_actions__OR__input_error = _write_if($scope0_reason, 0), $ui__input_actions__OR__input_error = _unfilled_if($scope0_reason, 0), $fg__input_onKeyDown = _filled_guard($scope0_reason, 1), $ui__input_error = _unfilled_if($scope0_reason, 3), $ui__input_actions = _unfilled_if($scope0_reason, 2), $cg__input_actions = _client_guard($scope0_reason, 2), $fg__input_actions = _filled_guard($scope0_reason, 2), $fg__input_error = _filled_guard($scope0_reason, 3), $wi__input_error = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_error__closures = /* @__PURE__ */ new Set();
	_html(`<div><textarea></textarea>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.actions || input.error) {
			const $scope1_id = _scope_id();
			_html("<div>");
			_if(() => {
				if (input.error) {
					const $scope2_id = _scope_id();
					_html(`<span>${_text_mark($scope2_id, "a", input.error, $wg__input_error, $scope0_reason, 3)}</span>`);
					_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "b0", $cg__input_error);
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_error__closures, _scope($scope2_id, { _: $wi__input_actions__OR__input_error && _scope_with_id($scope1_id) }), $cg__input_error && "b0", $wg__input_error);
					$wg__input_error || _resume_branch($scope2_id);
					return 0;
				}
			}, $scope1_id, "a", 1, $wg__input_error, 1, 0, 0, ["b1"], $scope0_reason, 3);
			_dynamic_tag($scope1_id, "b", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
			_html("</div>");
			$cg__input_actions && _patch_render($scope1_id, "b3");
			$cg__input_error && _patch_render($scope1_id, "b4");
			$wi__input_actions__OR__input_error && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["b2"], $scope0_reason, 0);
	_html("</div>");
	_script($scope0_id, "b5", 1, $fg__input_onKeyDown);
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "b3", "f");
	$fg__input_error && $cg__input_actions && _patch_render($scope0_id, "b4", "g");
	(!$cg__input_actions || !$cg__input_error) && _patch_render($scope0_id, "b7", (($fg__input_actions ? " f" : "") + ($fg__input_error ? " g" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		e: input.onKeyDown,
		f: $wi__input_error && ($ui__input_actions__OR__input_error || $ui__input_actions) && input.actions,
		g: _write_if($scope0_reason, 2) && ($ui__input_actions__OR__input_error || $ui__input_error) && input.error,
		j: $wi__input_error && $ui__input_actions__OR__input_error && $input_error__closures
	}) || ($fg__input_onKeyDown && _patch_write($scope0_id, "xe", input.onKeyDown, !_server_guard($scope0_reason, 1)), $fg__input_actions && $ui__input_error && _patch_write($scope0_id, "xf", input.actions, !_server_guard($scope0_reason, 2)), $fg__input_error && $ui__input_actions && _patch_write($scope0_id, "xg", input.error, !_server_guard($scope0_reason, 3)) && $cg__input_actions && _patch_subscribers($scope0_id, "b6", "g"));
});

// template.marko
const $Actions_content__walks = "Db%l";
const $Actions_content__template = "<button>send <!></button>";
const $setup = [
	[],
	["a3"],
	["a>", $setup$1]
];
_shells({
	a0: "a0",
	a: [$setup, `;${((_w0) => `/${_w0}&%b b`)($walks)};${((_w0) => `${_w0}<!><button class=toggle>toggle</button>`)($template)}`],
	a2: `a2;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Actions_content__walks)};${$Actions_content__template}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_open = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let error = void 0;
	const Actions = { content: _content_resume("a0", ({ label }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html(`<button>send ${_text_mark($scope2_id, "a", label, _write_guard($scope2_reason, 0) * 2, $scope2_reason, 0)}</button>`);
		_scope($scope2_id, {});
	}, $scope0_id) };
	_set_scope_reason(130);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	text_area_default({
		error,
		actions: Actions
	});
	_patch_child_end();
	_if(() => {
		if (input.open) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope2 = _peek_scope_id($scope1_id, "a", 1);
			Actions.content({ label: input.label });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope2)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a3");
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a1", "g");
	_patch_let($scope0_id, "a4", error);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 0) && ($ui__input_open || _unfilled_if($scope0_reason, 1)) && input.label,
		h: error,
		a: _existing_scope($childScope)
	}) || $fg__input_label && $ui__input_open && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 1));
}, 1);
