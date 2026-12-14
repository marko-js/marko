// tags/btn.marko
const $template$3 = "<button></button>";
const $setup$3 = [[], ["b5"]];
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
const $template$2 = "<div><label> </label><textarea></textarea><!></div>";
const $walks$1 = "E l b%l";
const $setup$2 = [[], ["e7"]];
_shells({
	e: "e !e7;E l b%;<div><label> </label><textarea></textarea><!></div>",
	e3: "e3;D%b%;<div class=actions><!><!></div>",
	e2: "e2;D ;<span> </span>"
});
var text_area_default = _template("e", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_error = _client_guard($scope0_reason, 7), $wg__input_error = _write_guard($scope0_reason, 7), $wi__input_actions__OR__input_error = _write_if($scope0_reason, 1), $ui__input_value__OR__input_valueChange = _unfilled_if($scope0_reason, 0), $ui__input_actions__OR__input_error = _unfilled_if($scope0_reason, 1), $fg__input_onKeyDown = _filled_guard($scope0_reason, 5), $ui__input_error = _unfilled_if($scope0_reason, 7), $ui__input_actions = _unfilled_if($scope0_reason, 6), $cg__input_actions = _client_guard($scope0_reason, 6), $fg__input_actions = _filled_guard($scope0_reason, 6), $fg__input_error = _filled_guard($scope0_reason, 7), $fg__input_value = _filled_guard($scope0_reason, 3), $fg__input_valueChange = _filled_guard($scope0_reason, 4), $wi__input_error = _write_if($scope0_reason, 7);
	const $scope0_id = _scope_id();
	const $el_getter = _hoist($scope0_id, "e0");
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
					_unfilled_if($scope0_reason, 7) && _patch_subscribe($scope2_id, "e1", $cg__input_error);
					_subscribe(_unfilled_if($scope0_reason, 7) && $input_error__closures, _scope($scope2_id, { _: $wi__input_actions__OR__input_error && _scope_with_id($scope1_id) }), $cg__input_error && "e1", $wg__input_error);
					$wg__input_error || _resume_branch($scope2_id);
					return 0;
				}
			}, $scope1_id, "a", 1, $wg__input_error, 1, 0, 0, ["e2"], $scope0_reason, 7);
			_dynamic_tag($scope1_id, "b", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 6), $scope0_reason, 6);
			_html("</div>");
			$cg__input_actions && _patch_render($scope1_id, "e4");
			$cg__input_error && _patch_render($scope1_id, "e5");
			$wi__input_actions__OR__input_error && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["e3"], $scope0_reason, 1);
	_html("</div>");
	const $return = $el_getter;
	_script($scope0_id, "e6", 1, $fg__input_onKeyDown);
	_script($scope0_id, "e7");
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "e4", "k");
	$fg__input_error && $cg__input_actions && _patch_render($scope0_id, "e5", "l");
	(!_client_guard($scope0_reason, 3) || !_client_guard($scope0_reason, 4)) && _patch_render($scope0_id, "e9", (($fg__input_value ? " g" : "") + ($fg__input_valueChange ? " h" : "")).slice(1), $scope0_reason, 0);
	(!$cg__input_actions || !$cg__input_error) && _patch_render($scope0_id, "e10", (($fg__input_actions ? " k" : "") + ($fg__input_error ? " l" : "")).slice(1), $scope0_reason, 1);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 4) && $ui__input_value__OR__input_valueChange && input.value,
		h: $ui__input_value__OR__input_valueChange && input.valueChange,
		j: input.onKeyDown,
		k: $wi__input_error && ($ui__input_actions__OR__input_error || $ui__input_actions) && input.actions,
		l: _write_if($scope0_reason, 6) && ($ui__input_actions__OR__input_error || $ui__input_error) && input.error,
		o: $wi__input_error && $ui__input_actions__OR__input_error && $input_error__closures
	}) || ($fg__input_value && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "xg", input.value, !_server_guard($scope0_reason, 3)), $fg__input_valueChange && $ui__input_value__OR__input_valueChange && _patch_write($scope0_id, "xh", input.valueChange, !_server_guard($scope0_reason, 4)), $fg__input_onKeyDown && _patch_write($scope0_id, "xj", input.onKeyDown, !_server_guard($scope0_reason, 5)), $fg__input_actions && $ui__input_error && _patch_write($scope0_id, "xk", input.actions, !_server_guard($scope0_reason, 6)), $fg__input_error && $ui__input_actions && _patch_write($scope0_id, "xl", input.error, !_server_guard($scope0_reason, 7)) && $cg__input_actions && _patch_subscribers($scope0_id, "e8", "l"));
	return $return;
});

// tags/message.marko
const $template$1 = "<li></li>";
const $setup$1 = [[]];
_shells({
	c: "c; ;<li></li>",
	c2: "c2;b%;<!><!><!>",
	c3: "c3; ; "
});
var message_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_text = _write_guard($scope0_reason, 0), $wi__input_text = _write_if($scope0_reason, 0), $ui__input_text = _unfilled_if($scope0_reason, 0), $fg__input_message_text = _filled_guard($scope0_reason, 1), $cg__input_text = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<li>");
	_if(() => {
		if (input.text) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.text, {}, 2, 0, 0, $wg__input_text, $scope0_reason, 0);
			$cg__input_text && _patch_render($scope1_id, "c0");
			$wi__input_text && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html(_text_mark($scope2_id, "a", input.message.text, _write_guard($scope0_reason, 1), $scope0_reason, 1));
			_client_guard($scope0_reason, 1) && _patch_render($scope2_id, "c1");
			_scope($scope2_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 1;
		}
	}, $scope0_id, "a", 1, $wg__input_text, 1, 0, 0, ["c2", "c3"], $scope0_reason, 0);
	_html(`</li>${_el_mark($scope0_id, "a", $wg__input_text)}`);
	$fg__input_message_text && $cg__input_text && _patch_render($scope0_id, "c1", "f");
	_scope($scope0_id, { f: $wi__input_text && ($ui__input_text || _unfilled_if($scope0_reason, 1)) && input.message?.text }) || $fg__input_message_text && $ui__input_text && _patch_write($scope0_id, "xf", input.message?.text, !_server_guard($scope0_reason, 1));
});

// tags/own-message.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<output> </output>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& D l`)(" b");
const $setup = [
	[],
	["d21"],
	["a>", $setup$1]
];
_shells({
	d4: "d4",
	d12: [[
		["d10", "d11"],
		[],
		["a>", $setup$3],
		["c>", $setup$3]
	], `;${/*@__PURE__*/ ((_w0, _w1) => `0${_w0}&0${_w1}&`)(" b", " b")}=B3;${/*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($template$3, $template$3)}`],
	d18: "d18;b%;<!><!><!>",
	d: [$setup, `;${((_w0) => `/${_w0}& D l`)(" b")};${((_w0) => `${_w0}<output> </output>`)($template$1)}`],
	d17: [[
		[],
		["d13"],
		["b>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => ` D/${_w0}&l`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<form>${_w0}</form>`)($template$2)}`],
	d19: "d19; ; "
});
var own_message_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_message_id = _updates_from($scope0_reason, 4), $cg__input_message_id = _client_guard($scope0_reason, 4), $cg__input_message_text = _client_guard($scope0_reason, 3), $wg__input_message_text = _write_guard($scope0_reason, 3), $cg__input_editing = _client_guard($scope0_reason, 2), $wg__input_editing = _write_guard($scope0_reason, 2), $ui__input_editing = _unfilled_if($scope0_reason, 2), $wi__input_message_text = _write_if($scope0_reason, 3), $wi__input_editing = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_message_id__closures = /* @__PURE__ */ new Set();
	const $mounted__closures = /* @__PURE__ */ new Set();
	const $input_message_text__closures = /* @__PURE__ */ new Set();
	const $input_editing__closures = /* @__PURE__ */ new Set();
	_filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xi", input.message?.id, !_server_guard($scope0_reason, 4)) && $cg__input_editing && _patch_subscribers($scope0_id, "d23", "i");
	let mounted = false;
	let saved = "no";
	_set_scope_reason(_updates_from($scope0_reason, 1) << 3);
	const $childScope4 = _peek_scope_id($scope0_id, "a", 3);
	message_default({
		message: input.message,
		text: attrTag({ content: _content("d18", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_if(() => {
				if (input.editing) {
					const $scope2_id = _scope_id();
					const $actions_content__subscribers = /* @__PURE__ */ new Set();
					const $if_content__value_length__closures = /* @__PURE__ */ new Set();
					let value = input.message.text;
					_html("<form>");
					_set_scope_reason(130);
					const $childScope3 = _peek_scope_id($scope2_id, "b", 2);
					text_area_default({
						label: "Message",
						value,
						valueChange: _resume_scoped((_new_value) => value = _new_value, "d0", $scope2_id),
						onKeyDown: _resume_scoped(function(e) {
							if (e.key === "Enter") {
								e.preventDefault();
								(($submitButton) => $submitButton())(_hoist_read_error).click();
							} else if (e.key === "Escape") {
								e.preventDefault();
								(($cancelButton) => $cancelButton())(_hoist_read_error).click();
							}
						}, "d1", $scope2_id),
						actions: attrTag({ content: _content("d12", () => {
							_scope_reason();
							const $scope3_id = _scope_id(), $ui__input_message_id = _unfilled_if($scope0_reason, 4);
							_set_scope_reason($uf__input_message_id << 1 | $uf__input_message_id << 3 | $uf__input_message_id << 5 | $uf__input_message_id << 7 | $uf__input_message_id << 9 | $uf__input_message_id << 11);
							const $childScope = _peek_scope_id($scope3_id, "a", 0, $ui__input_message_id && 1);
							let $cancelButton = btn_default({
								type: "button",
								label: "Cancel",
								onClick: _bind_resume(function() {
									saved = "cancel:" + input.message.id;
								}, "d2", $scope3_id),
								icon: attrTag({ content: _content_resume("d4", () => {
									_scope_reason();
									_scope_id();
									_html("<i>x</i>");
								}, $scope3_id) })
							});
							$ui__input_message_id && _var($scope3_id, "b", $childScope, "d5");
							_patch_child_end();
							_set_scope_reason(8190);
							const $childScope2 = _peek_scope_id($scope3_id, "c", 1, 1);
							let $submitButton = btn_default({
								type: "button",
								label: "Save",
								disabled: mounted,
								onClick: _resume_scoped(function() {
									saved = "save:" + input.message.id;
								}, "d3", $scope3_id),
								icon: attrTag({ content: _content_resume("d6", () => {
									_scope_reason();
									_scope_id();
									_html("<i>s</i>");
								}, $scope3_id) })
							});
							_var($scope3_id, "d", $childScope2, "d7");
							_patch_child_end();
							_patch_write($scope3_id, "wf", $cancelButton, 1);
							_patch_write($scope3_id, "wg", $submitButton, 1);
							_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope3_id, "d8", $cg__input_message_id);
							!$cg__input_message_id && _patch_render($scope3_id, "d9", _filled_guard($scope0_reason, 4) && "^^^i");
							_subscribe($if_content__value_length__closures, _subscribe($mounted__closures, _subscribe($ui__input_message_id && $input_message_id__closures, _subscribe($actions_content__subscribers, _scope($scope3_id, {
								f: $cancelButton,
								g: $submitButton,
								_: _scope_with_id($scope2_id),
								a: _existing_scope($childScope),
								c: _existing_scope($childScope2)
							})), $cg__input_message_id && "d8", 0), "d10", 0), "d11", 0);
							_resume_branch($scope3_id);
						}, $scope2_id, 0) })
					});
					_patch_child_end();
					_html(`</form>${_el_mark($scope2_id, "a")}`);
					_script($scope2_id, "d13");
					$cg__input_message_text && _patch_render($scope2_id, "d14");
					_filled_guard($scope0_reason, 3) && _patch_let($scope2_id, "d15", value);
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_message_text__closures, _scope($scope2_id, {
						d: value?.length,
						_: _scope_with_id($scope1_id),
						B3: $actions_content__subscribers,
						p: $if_content__value_length__closures,
						b: _existing_scope($childScope3)
					}), $cg__input_message_text && "d14");
					return 0;
				} else {
					const $scope4_id = _scope_id();
					_html(_text_mark($scope4_id, "a", input.message.text, $wg__input_message_text * 2, $scope0_reason, 3));
					$cg__input_message_text && _patch_render($scope4_id, "d16");
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_message_text__closures, _scope($scope4_id, {
						_: _write_if($scope0_reason, 0) && _scope_with_id($scope1_id),
						Cm: $wi__input_message_text && 1
					}), $cg__input_message_text && "d16", $wg__input_message_text);
					$wg__input_message_text || _resume_branch($scope4_id);
					return 1;
				}
			}, $scope1_id, "a", 1, $wg__input_editing, 1, 0, 0, ["d17", "d19"], $scope0_reason, 2);
			$cg__input_editing && _patch_render($scope1_id, "d20");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_editing__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_editing && "d20", $wg__input_editing);
			$wg__input_editing || _resume_branch($scope1_id);
		}, $scope0_id, 0) })
	});
	_patch_child_end();
	_html(`<output${_attr("data-id", input.message.id, $scope0_id, "b", $scope0_reason, 4)}>${_text_mark($scope0_id, "c", saved, 1, 0, 0)}</output>${_el_mark($scope0_id, "b", _write_guard($scope0_reason, 4))}`);
	_script($scope0_id, "d21");
	_patch_let($scope0_id, "d24", mounted);
	_scope($scope0_id, {
		h: $wi__input_editing && ($ui__input_editing || _unfilled_if($scope0_reason, 3)) && input.message?.text,
		i: input.message?.id,
		j: mounted,
		n: _write_if($scope0_reason, 4) && $input_message_id__closures,
		o: $mounted__closures,
		m: $wi__input_message_text && $input_message_text__closures,
		l: $wi__input_editing && $input_editing__closures,
		a: _existing_scope($childScope4)
	}) || _filled_guard($scope0_reason, 3) && $ui__input_editing && _patch_write($scope0_id, "xh", input.message?.text, !_server_guard($scope0_reason, 3)) && $cg__input_editing && _patch_subscribers($scope0_id, "d22", "h");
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
	const $scope0_reason = _scope_reason(), $uf__input_messages = _updates_from($scope0_reason, 1), $ui__input_messages = _unfilled_if($scope0_reason, 1), $fg__input_editId = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_for_of(input.messages, (m) => {
		const $scope1_id = _scope_id();
		_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | $uf__input_messages << 3 | _updates_from($scope0_reason, 2) << 5 | $uf__input_messages << 7 | $uf__input_messages << 9);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		own_message_default({
			message: m,
			editing: m.id === input.editId
		});
		_patch_child_end();
		_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a0");
		_scope($scope1_id, {
			M: _unfilled_if($scope0_reason, 2) && m?.id,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a1", $scope0_reason, 1);
	$fg__input_editId && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 1) && ($ui__input_messages || _unfilled_if($scope0_reason, 2)) && input.editId }) || $fg__input_editId && $ui__input_messages && _patch_write($scope0_id, "xe", input.editId, !_server_guard($scope0_reason, 2));
}, 1);
