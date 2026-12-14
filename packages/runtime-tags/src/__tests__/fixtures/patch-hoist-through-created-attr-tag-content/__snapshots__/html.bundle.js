// tags/btn.marko
const $template$2 = "<button></button>";
const $setup$2 = [[], ["b5"]];
_shells({
	b: "b !b5; ;<button></button>",
	b4: "b4;b%;<!><!><!>",
	b3: "b3;b%;<!><!><!>"
});
var btn_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_icon = _write_if($scope0_reason, 2), $ui__input_icon = _unfilled_if($scope0_reason, 2), $fg__input_content = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $el = _el($scope0_id, "b0");
	const { icon, label, ...rest } = input;
	_html(`<button${_attr("aria-label", label, $scope0_id, "a", $scope0_reason, 4)}${_attrs_partial(rest, { "aria-label": 1 }, "a", $scope0_id, "button", 0, $scope0_reason, 5)}>`);
	_if(() => {
		if (icon) {
			const $scope2_id = _scope_id();
			_dynamic_tag($scope2_id, "a", _client_renders($scope0_reason, 3) ? 0 : icon.content, {}, 2, 0, 0, _write_guard($scope0_reason, 3), $scope0_reason, 3);
			_client_guard($scope0_reason, 3) && _patch_render($scope2_id, "b1");
			$wi__input_icon && _scope($scope2_id, { _: _write_if($scope0_reason, 3) && _scope_with_id($scope0_id) });
			return 0;
		} else {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "b2");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 1;
		}
	}, $scope0_id, "a", 1, 1, 1, 0, 0, ["b3", "b4"], $scope0_reason, 2);
	_html(`</button>${_el_mark($scope0_id, "a")}`);
	const $return = $el;
	_script($scope0_id, "b5");
	_filled_guard($scope0_reason, 3) && $ui__input_icon && _patch_write($scope0_id, "wf", icon?.content, 1);
	$fg__input_content && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "b2", "d");
	_scope($scope0_id, {
		d: $wi__input_icon && ($ui__input_icon || _unfilled_if($scope0_reason, 1)) && input.content,
		f: $wi__input_icon && ($ui__input_icon || _unfilled_if($scope0_reason, 3)) && icon?.content
	}) || $fg__input_content && $ui__input_icon && _patch_write($scope0_id, "xd", input.content, !_server_guard($scope0_reason, 1));
	return $return;
});

// tags/text-area.marko
const $template$1 = "<div><label> </label><textarea></textarea><!></div>";
const $walks$1 = "E l b%l";
const $setup$1 = [[], ["d7"]];
_shells({
	d: "d !d7;E l b%;<div><label> </label><textarea></textarea><!></div>",
	d3: "d3;D%b%;<div class=actions><!><!></div>",
	d2: "d2;D ;<span> </span>"
});
var text_area_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_error = _client_guard($scope0_reason, 7), $wg__input_error = _write_guard($scope0_reason, 7), $wi__input_actions__OR__input_error = _write_if($scope0_reason, 1), $ui__input_value__OR__input_valueChange = _unfilled_if($scope0_reason, 0), $ui__input_actions__OR__input_error = _unfilled_if($scope0_reason, 1), $fg__input_onKeyDown = _filled_guard($scope0_reason, 5), $ui__input_error = _unfilled_if($scope0_reason, 7), $ui__input_actions = _unfilled_if($scope0_reason, 6), $cg__input_actions = _client_guard($scope0_reason, 6), $fg__input_actions = _filled_guard($scope0_reason, 6), $fg__input_error = _filled_guard($scope0_reason, 7), $fg__input_value = _filled_guard($scope0_reason, 3), $fg__input_valueChange = _filled_guard($scope0_reason, 4), $wi__input_error = _write_if($scope0_reason, 7);
	const $scope0_id = _scope_id();
	const $el_getter = _hoist($scope0_id, "d0");
	const $input_error__closures = /* @__PURE__ */ new Set();
	_html(`<div><label>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</label><textarea>${_attr_textarea_value($scope0_id, "b", input.value, input.valueChange, 3, $scope0_reason, 0)}</textarea>${_el_mark($scope0_id, "b")}`);
	_if(() => {
		if (input.actions || input.error) {
			const $scope1_id = _scope_id();
			_html("<div class=actions>");
			_if(() => {
				if (input.error) {
					const $scope2_id = _scope_id();
					_html(`<span>${_text_mark($scope2_id, "a", input.error, $wg__input_error, $scope0_reason, 7)}</span>`);
					_unfilled_if($scope0_reason, 7) && _patch_subscribe($scope2_id, "d1", $cg__input_error);
					_subscribe(_unfilled_if($scope0_reason, 7) && $input_error__closures, _scope($scope2_id, { _: $wi__input_actions__OR__input_error && _scope_with_id($scope1_id) }), $cg__input_error && "d1", $wg__input_error);
					$wg__input_error || _resume_branch($scope2_id);
					return 0;
				}
			}, $scope1_id, "a", 1, $wg__input_error, 1, 0, 0, ["d2"], $scope0_reason, 7);
			_dynamic_tag($scope1_id, "b", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 6), $scope0_reason, 6);
			_html("</div>");
			$cg__input_actions && _patch_render($scope1_id, "d4");
			$cg__input_error && _patch_render($scope1_id, "d5");
			$wi__input_actions__OR__input_error && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["d3"], $scope0_reason, 1);
	_html("</div>");
	const $return = $el_getter;
	_script($scope0_id, "d6", 1, $fg__input_onKeyDown);
	_script($scope0_id, "d7");
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "d4", "k");
	$fg__input_error && $cg__input_actions && _patch_render($scope0_id, "d5", "l");
	(!_client_guard($scope0_reason, 3) || !_client_guard($scope0_reason, 4)) && _patch_render($scope0_id, "d9", (($fg__input_value ? " g" : "") + ($fg__input_valueChange ? " h" : "")).slice(1), $scope0_reason, 0);
	(!$cg__input_actions || !$cg__input_error) && _patch_render($scope0_id, "d10", (($fg__input_actions ? " k" : "") + ($fg__input_error ? " l" : "")).slice(1), $scope0_reason, 1);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 4) && $ui__input_value__OR__input_valueChange && input.value,
		h: $ui__input_value__OR__input_valueChange && input.valueChange,
		j: input.onKeyDown,
		k: $wi__input_error && ($ui__input_actions__OR__input_error || $ui__input_actions) && input.actions,
		l: _write_if($scope0_reason, 6) && ($ui__input_actions__OR__input_error || $ui__input_error) && input.error,
		o: $wi__input_error && $ui__input_actions__OR__input_error && $input_error__closures
	}) || ($fg__input_value && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "xg", input.value, !_server_guard($scope0_reason, 3)), $fg__input_valueChange && $ui__input_value__OR__input_valueChange && _patch_write($scope0_id, "xh", input.valueChange, !_server_guard($scope0_reason, 4)), $fg__input_onKeyDown && _patch_write($scope0_id, "xj", input.onKeyDown, !_server_guard($scope0_reason, 5)), $fg__input_actions && $ui__input_error && _patch_write($scope0_id, "xk", input.actions, !_server_guard($scope0_reason, 6)), $fg__input_error && $ui__input_actions && _patch_write($scope0_id, "xl", input.error, !_server_guard($scope0_reason, 7)) && $cg__input_actions && _patch_subscribers($scope0_id, "d8", "l"));
	return $return;
});

// tags/composer.marko
const $template = /*@__PURE__*/ ((_w0) => `<form>${_w0}</form><output> </output>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` D/${_w0}&lD l`)($walks$1);
const $setup = [
	[],
	["c10"],
	["b>", $setup$1]
];
_shells({
	c9: [[
		["c7", "c8"],
		[],
		["a>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `0${_w0}&`)(" b")}=B1;${$template$2}`],
	c: [$setup, `;${((_w0) => ` D/${_w0}&lD l`)($walks$1)};${((_w0) => `<form>${_w0}</form><output> </output>`)($template$1)}`]
});
var composer_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_slug = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $actions_content__subscribers = /* @__PURE__ */ new Set();
	const $input_slug__closures = /* @__PURE__ */ new Set();
	const $value_length__closures = /* @__PURE__ */ new Set();
	const $mounted__closures = /* @__PURE__ */ new Set();
	let value = "hi";
	let mounted = false;
	let sent = "no";
	_html("<form>");
	_set_scope_reason(130);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	text_area_default({
		label: "Message",
		value,
		valueChange: _resume_scoped((_new_value) => value = _new_value, "c0", $scope0_id),
		onKeyDown: _resume_scoped(function(e) {
			if (e.key === "Enter") {
				e.preventDefault();
				(($submitButton) => $submitButton())(_hoist_read_error).click();
			}
		}, "c1", $scope0_id),
		actions: attrTag({ content: _content("c9", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_set_scope_reason(8190);
			const $childScope = _peek_scope_id($scope1_id, "a", 0, 1);
			let $submitButton = btn_default({
				type: "button",
				label: "Send",
				disabled: mounted,
				onClick: _resume_scoped(function() {
					sent = "sent:" + input.slug;
				}, "c2", $scope1_id),
				icon: attrTag({ content: _content_resume("c3", () => {
					_scope_reason();
					_scope_id();
					_html("<i>send</i>");
				}, $scope1_id) })
			});
			_var($scope1_id, "b", $childScope, "c4");
			_patch_child_end();
			_patch_write($scope1_id, "wd", $submitButton, 1);
			_unfilled_if($scope0_reason, 0) && $cg__input_slug && _patch_subscribe($scope1_id, "c5");
			_patch_render($scope1_id, "c6", _filled_guard($scope0_reason, 0) && "^f");
			_subscribe($mounted__closures, _subscribe($value_length__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_slug__closures, _subscribe($actions_content__subscribers, _scope($scope1_id, {
				d: $submitButton,
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			})), $cg__input_slug && "c5", 0), "c7", 0), "c8", 0);
			_resume_branch($scope1_id);
		}, $scope0_id, 0) })
	});
	_patch_child_end();
	_html(`</form>${_el_mark($scope0_id, "a")}<output>${_text_mark($scope0_id, "c", sent, 1, 0, 0)}</output>`);
	_script($scope0_id, "c10");
	_patch_let($scope0_id, "c11", value);
	_patch_let($scope0_id, "c12", mounted);
	_scope($scope0_id, {
		f: input.slug,
		h: value?.length,
		i: mounted,
		B1: $actions_content__subscribers,
		k: _write_if($scope0_reason, 0) && $input_slug__closures,
		l: $value_length__closures,
		m: $mounted__closures,
		b: _existing_scope($childScope2)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.slug, !_server_guard($scope0_reason, 0));
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a1: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_slug = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			composer_default({ slug: input.slug });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	$fg__input_slug && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.slug }) || $fg__input_slug && $ui__input_show && _patch_write($scope0_id, "xe", input.slug, !_server_guard($scope0_reason, 1));
}, 1);
