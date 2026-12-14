// tags/card.marko
const $template = "<button>switch</button><!><!><!>";
const $walks = " b%b%c";
const $setup = [[], ["b1"]];
_shells({
	b0: "b0",
	b: "b !b1; b%b%;<button>switch</button><!><!><!>"
});
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 0), $cr__input_content = _client_renders($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const Other = { content: _content_resume("b0", () => {
		_scope_id();
		_scope_reason();
		_html("<b>other</b>");
	}, $scope0_id) };
	let c = input.content;
	_html(`<button>switch</button>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", $cr__input_content ? 0 : c, {}, 2, 0, 0, 1, $cg__input_content << 1, 0, 1);
	_dynamic_tag($scope0_id, "c", $cr__input_content ? 0 : c, {}, 10, 0, 0, 1, $cg__input_content << 1, 0, 1);
	_script($scope0_id, "b1");
	_patch_write($scope0_id, "wg", Other, 1);
	_scope($scope0_id, { g: Other });
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a3: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 2), $wg__input_show = _write_guard($scope0_reason, 1), $ui__input_rows = _unfilled_if($scope0_reason, 0), $sg__input_show = _server_guard($scope0_reason, 1), $sg__input_label = _server_guard($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	let $input_show__closures;
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		$input_label__closures ||= /* @__PURE__ */ new Set();
		$input_show__closures ||= /* @__PURE__ */ new Set();
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		card_default({ content: _content_resume("a2", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_if(() => {
				if (input.show) {
					const $scope3_id = _scope_id();
					const uid = _id("A");
					_html(`<input${_attr("id", uid)}><label${_attr("for", uid)}>${_text_mark($scope3_id, "c", input.label, $wg__input_label)}</label>`);
					_client_guard($scope0_reason, 2) && _patch_render($scope3_id, "a0");
					_subscribe($wi__input_label && $input_label__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), "a0", $wg__input_label);
					return 0;
				}
			}, $scope2_id, "a", $wg__input_show, $wg__input_show);
			_client_guard($scope0_reason, 1) && _patch_render($scope2_id, "a1");
			_subscribe($wi__input_show && $input_show__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "a1", $wg__input_show);
		}, $scope1_id) });
		_patch_child_end();
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a3", $scope0_reason, 0);
	_scope($scope0_id, {
		e: (!$sg__input_show || $ui__input_rows || $input_show__closures) && input.show,
		f: (!$sg__input_label || $ui__input_rows || $input_label__closures) && input.label,
		h: $wi__input_label && $input_label__closures,
		g: $wi__input_show && $input_show__closures
	}) || (_filled_guard($scope0_reason, 1) && (!$sg__input_show || $ui__input_rows || $input_show__closures) && _patch_write($scope0_id, "xe", input.show, !$sg__input_show) && _patch_subscribers($scope0_id, "a4", "e"), _filled_guard($scope0_reason, 2) && (!$sg__input_label || $ui__input_rows || $input_label__closures) && _patch_write($scope0_id, "xf", input.label, !$sg__input_label) && _patch_subscribers($scope0_id, "a5", "f"));
}, 1);
