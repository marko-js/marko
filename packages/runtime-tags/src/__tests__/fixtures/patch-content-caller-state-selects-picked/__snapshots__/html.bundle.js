// tags/link-button.marko
_shells({
	b: "b !b4; ;<a></a>",
	b3: "b3;b%;<!><!><!>",
	b2: "b2;b%;<!><!><!>"
});
var link_button_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_icon = _write_if($scope0_reason, 2), $ui__input_icon = _unfilled_if($scope0_reason, 2), $fg__input_content = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const { icon, ...rest } = input;
	_html(`<a${_attrs(rest, "a", $scope0_id, "a", 0, $scope0_reason, 4)}>`);
	_if(() => {
		if (icon) {
			const $scope2_id = _scope_id();
			_dynamic_tag($scope2_id, "a", _client_renders($scope0_reason, 3) ? 0 : icon.content, {}, 2, 0, 0, _write_guard($scope0_reason, 3), $scope0_reason, 3);
			_client_guard($scope0_reason, 3) && _patch_render($scope2_id, "b0");
			$wi__input_icon && _scope($scope2_id, { _: _write_if($scope0_reason, 3) && _scope_with_id($scope0_id) });
			return 0;
		} else {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "b1");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 1;
		}
	}, $scope0_id, "a", 1, 1, 1, 0, 0, ["b2", "b3"], $scope0_reason, 2);
	_html(`</a>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b4");
	_filled_guard($scope0_reason, 3) && $ui__input_icon && _patch_write($scope0_id, "wf", icon?.content, 1);
	$fg__input_content && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "b1", "d");
	_scope($scope0_id, {
		d: $wi__input_icon && ($ui__input_icon || _unfilled_if($scope0_reason, 1)) && input.content,
		f: $wi__input_icon && ($ui__input_icon || _unfilled_if($scope0_reason, 3)) && icon?.content
	}) || $fg__input_content && $ui__input_icon && _patch_write($scope0_id, "xd", input.content, !_server_guard($scope0_reason, 1));
});

// tags/text-area.marko
const $template = "<div><textarea></textarea><!></div>";
const $walks = "D b%l";
const $setup$1 = [[]];
_shells({
	c: "c;D b%;<div><textarea></textarea><!></div>",
	c2: "c2;D%b%;<div><!><!></div>",
	c1: "c1;D ;<span> </span>"
});
var text_area_default = _template("c", (input) => {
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
					_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "c0", $cg__input_error);
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_error__closures, _scope($scope2_id, { _: $wi__input_actions__OR__input_error && _scope_with_id($scope1_id) }), $cg__input_error && "c0", $wg__input_error);
					$wg__input_error || _resume_branch($scope2_id);
					return 0;
				}
			}, $scope1_id, "a", 1, $wg__input_error, 1, 0, 0, ["c1"], $scope0_reason, 3);
			_dynamic_tag($scope1_id, "b", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
			_html("</div>");
			$cg__input_actions && _patch_render($scope1_id, "c3");
			$cg__input_error && _patch_render($scope1_id, "c4");
			$wi__input_actions__OR__input_error && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["c2"], $scope0_reason, 0);
	_html("</div>");
	_script($scope0_id, "c5", 1, $fg__input_onKeyDown);
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "c3", "f");
	$fg__input_error && $cg__input_actions && _patch_render($scope0_id, "c4", "g");
	(!$cg__input_actions || !$cg__input_error) && _patch_render($scope0_id, "c7", (($fg__input_actions ? " f" : "") + ($fg__input_error ? " g" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		e: input.onKeyDown,
		f: $wi__input_error && ($ui__input_actions__OR__input_error || $ui__input_actions) && input.actions,
		g: _write_if($scope0_reason, 2) && ($ui__input_actions__OR__input_error || $ui__input_error) && input.error,
		j: $wi__input_error && $ui__input_actions__OR__input_error && $input_error__closures
	}) || ($fg__input_onKeyDown && _patch_write($scope0_id, "xe", input.onKeyDown, !_server_guard($scope0_reason, 1)), $fg__input_actions && $ui__input_error && _patch_write($scope0_id, "xf", input.actions, !_server_guard($scope0_reason, 2)), $fg__input_error && $ui__input_actions && _patch_write($scope0_id, "xg", input.error, !_server_guard($scope0_reason, 3)) && $cg__input_actions && _patch_subscribers($scope0_id, "c6", "g"));
});

// template.marko
const $setup = [
	[],
	["a3"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}& b`)($walks)};${((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_href = _updates_from($scope0_reason, 0), $wi__input_href = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_href__closures = /* @__PURE__ */ new Set();
	let error = void 0;
	_set_scope_reason(130);
	const $childScope2 = _peek_scope_id($scope0_id, "a", 1);
	text_area_default({
		error,
		actions: attrTag({ content: _content_resume("a2", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_href << 1 | $uf__input_href << 3 | $uf__input_href << 5 | $uf__input_href << 7 | $uf__input_href << 9);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			link_button_default({
				href: input.href,
				icon: attrTag({ content: _content_resume("a0", () => {
					_scope_reason();
					_scope_id();
					_html("<i>x</i>");
				}, $scope1_id) })
			});
			_patch_child_end();
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a1");
			_subscribe($wi__input_href && $input_href__closures, _scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: $wi__input_href && _existing_scope($childScope)
			}), "a1", 0);
			_write_guard($scope0_reason, 0) && _resume_branch($scope1_id);
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a3");
	_patch_let($scope0_id, "a5", error);
	_scope($scope0_id, {
		e: input.href,
		f: error,
		g: $wi__input_href && $input_href__closures,
		a: _existing_scope($childScope2)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.href, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a4", "e");
}, 1);
