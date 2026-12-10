// tags/icon.marko
_shells({ c: "c !c0; D ;<i> </i>" });
var icon_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let on = false;
	_html(`<i>${_text_mark($scope0_id, "b", "-")}</i>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "c0");
	_patch_let($scope0_id, "c1", on);
	_scope($scope0_id, { c: on });
});

// tags/icon-button.marko
_shells({ b: "b;D%;<button><!></button>" });
var icon_button_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<button>");
	_dynamic_tag($scope0_id, "a", input.icon, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</button>");
	_scope($scope0_id, {});
});

// tags/text-area.marko
const $template = "<div><textarea></textarea><!></div>";
const $walks = "D b%l";
const $setup$1 = [[]];
_shells({
	d: "d;D b%;<div><textarea></textarea><!></div>",
	d2: "d2;D%b%;<div><!><!></div>",
	d1: "d1;D ;<span> </span>"
});
var text_area_default = _template("d", (input) => {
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
					_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "d0", $cg__input_error);
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_error__closures, _scope($scope2_id, { _: $wi__input_actions__OR__input_error && _scope_with_id($scope1_id) }), $cg__input_error && "d0", $wg__input_error);
					$wg__input_error || _resume_branch($scope2_id);
					return 0;
				}
			}, $scope1_id, "a", 1, $wg__input_error, 1, 0, 0, ["d1"], $scope0_reason, 3);
			_dynamic_tag($scope1_id, "b", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
			_html("</div>");
			$cg__input_actions && _patch_render($scope1_id, "d3");
			$cg__input_error && _patch_render($scope1_id, "d4");
			$wi__input_actions__OR__input_error && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["d2"], $scope0_reason, 0);
	_html("</div>");
	_script($scope0_id, "d5", 1, $fg__input_onKeyDown);
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "d3", "f");
	$fg__input_error && $cg__input_actions && _patch_render($scope0_id, "d4", "g");
	(!$cg__input_actions || !$cg__input_error) && _patch_render($scope0_id, "d7", (($fg__input_actions ? " f" : "") + ($fg__input_error ? " g" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		e: input.onKeyDown,
		f: $wi__input_error && ($ui__input_actions__OR__input_error || $ui__input_actions) && input.actions,
		g: _write_if($scope0_reason, 2) && ($ui__input_actions__OR__input_error || $ui__input_error) && input.error,
		j: $wi__input_error && $ui__input_actions__OR__input_error && $input_error__closures
	}) || ($fg__input_onKeyDown && _patch_write($scope0_id, "xe", input.onKeyDown, !_server_guard($scope0_reason, 1)), $fg__input_actions && $ui__input_error && _patch_write($scope0_id, "xf", input.actions, !_server_guard($scope0_reason, 2)), $fg__input_error && $ui__input_actions && _patch_write($scope0_id, "xg", input.error, !_server_guard($scope0_reason, 3)) && $cg__input_actions && _patch_subscribers($scope0_id, "d6", "g"));
});

// template.marko
const $setup = [
	[],
	["a2"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}& bD l`)($walks)};${((_w0) => `${_w0}<button class=toggle>toggle</button><p> </p>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let error = void 0;
	_set_scope_reason(130);
	const $childScope = _peek_scope_id($scope0_id, "a", 2);
	text_area_default({
		error,
		actions: attrTag({ content: _content_resume("a1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_set_scope_reason(0);
			_patch_child(1);
			icon_button_default({ icon: attrTag({ content: _content("a0", () => {
				_scope_reason();
				_scope_id();
				_patch_child(0);
				icon_default({});
				_patch_child_end();
			}, $scope1_id) }) });
			_patch_child_end();
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}<p>${_text_mark($scope0_id, "c", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a3", error);
	_scope($scope0_id, {
		g: error,
		a: _existing_scope($childScope)
	});
}, 1);
