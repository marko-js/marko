// tags/btn.marko
_shells({ b: "b !b0; D%b%;<i><!><!></i>" });
var btn_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<i>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}${_text_mark($scope0_id, "c", n, 2)}</i>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_patch_let($scope0_id, "b1", n);
	_scope($scope0_id, { g: n });
});

// tags/defn.marko
_shells({
	d0: "d0 !d1",
	d: "d;b%;<!><!><!>"
});
var defn_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $ui__input_tag = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const Inner = { content: _content_resume("d0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "b", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "d1");
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "d2", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "d2");
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.tag, { content: Inner }, 1, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	$ui__input_tag && _patch_write($scope0_id, "wf", Inner, 1);
	_client_guard($scope0_reason, 1) && _patch_render($scope0_id, "d4");
	_scope($scope0_id, {
		d: input.label,
		f: $ui__input_tag && Inner,
		h: _write_if($scope0_reason, 0) && $input_label__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "d3", "d");
});

// tags/card.marko
const $template = "<section><button>clear</button><!></section>";
const $walks = "D b%l";
const $setup = [[], ["c0"]];
_shells({ c: "c !c0;D b%;<section><button>clear</button><!></section>" });
var card_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let c = input.content;
	_html(`<section><button>clear</button>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 0) ? 0 : c, {}, 2, 0, 0, 1, _client_guard($scope0_reason, 0) << 1, 0, 1);
	_html("</section>");
	_script($scope0_id, "c0");
	_scope($scope0_id, {});
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a3: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 2), $sg__input_label = _server_guard($scope0_reason, 2), $sg__input_tag = _server_guard($scope0_reason, 3), $wi__input_tag = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	let $input_tag__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= /* @__PURE__ */ new Set();
			$input_tag__closures ||= /* @__PURE__ */ new Set();
			_set_scope_reason(0);
			const $childScope3 = _peek_scope_id($scope1_id, "a", 2);
			card_default({ content: _content_resume("a2", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_set_scope_reason($uf__input_label << 1);
				const $childScope = _peek_scope_id($scope2_id, "a", 0);
				btn_default({ label: input.label });
				_patch_child_end();
				_set_scope_reason($uf__input_label << 1 | _updates_from($scope0_reason, 3) << 3);
				const $childScope2 = _peek_scope_id($scope2_id, "b", 1);
				defn_default({
					label: input.label,
					tag: input.tag
				});
				_patch_child_end();
				_client_guard($scope0_reason, 2) && _patch_render($scope2_id, "a0");
				_client_guard($scope0_reason, 3) && _patch_render($scope2_id, "a1");
				_subscribe($wi__input_tag && $input_tag__closures, _subscribe($wi__input_label && $input_label__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					a: $wi__input_label && _existing_scope($childScope),
					b: _write_if($scope0_reason, 0) && _existing_scope($childScope2)
				}), "a0", 0), "a1", 0);
				(_write_guard($scope0_reason, 2) || _write_guard($scope0_reason, 3)) && _resume_branch($scope2_id);
			}, $scope1_id) });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope3)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a3"], $scope0_reason, 1);
	_scope($scope0_id, {
		e: (!$sg__input_label || $ui__input_show || $input_label__closures) && input.label,
		f: (!$sg__input_tag || $ui__input_show || $input_tag__closures) && input.tag,
		g: $wi__input_label && $input_label__closures,
		h: $wi__input_tag && $input_tag__closures
	}) || (_filled_guard($scope0_reason, 2) && (!$sg__input_label || $ui__input_show || $input_label__closures) && _patch_write($scope0_id, "xe", input.label, !$sg__input_label) && _patch_subscribers($scope0_id, "a4", "e"), _filled_guard($scope0_reason, 3) && (!$sg__input_tag || $ui__input_show || $input_tag__closures) && _patch_write($scope0_id, "xf", input.tag, !$sg__input_tag) && _patch_subscribers($scope0_id, "a5", "f"));
}, 1);
