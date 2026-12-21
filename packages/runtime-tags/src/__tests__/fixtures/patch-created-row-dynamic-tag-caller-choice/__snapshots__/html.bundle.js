// tags/rowsy.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $setup = [[], ["b0"]];
_shells({
	b4: "b4",
	b1: "b1 b3",
	b: "b !b0; D l%;<button> </button><!><!>",
	b7: "b7;b%;<!><!><!>",
	b10: "b10;b%;<!><!><!>"
});
var rowsy_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $cg__input_tags__OR__input_card = _client_guard($scope0_reason, 0), $wi__input_tags__OR__input_card = _write_if($scope0_reason, 0), $ui__input_tags__OR__input_card = _unfilled_if($scope0_reason, 0), $fg__input_card = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $n__closures = /* @__PURE__ */ new Set();
	const Card = { content: _content_resume("b4", ({ label, content }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason();
		_html(`<p>${_text_mark($scope3_id, "a", label, 1, 4, 0)}`);
		_if(() => {
			if (label) {
				const $scope4_id = _scope_id();
				_dynamic_tag($scope4_id, "a", content, {}, 2, 0, 0, _write_guard($scope3_reason, 2));
				_write_if($scope3_reason, 0) && _scope($scope4_id, { _: _write_if($scope3_reason, 2) && _scope_with_id($scope3_id) });
				return 0;
			}
		}, $scope3_id, "b", 1, _write_guard($scope3_reason, 1), 1, 0, 0, ["b10"]);
		_html("</p>");
		_scope($scope3_id, { f: _unfilled_if($scope3_reason, 1) && content });
	}, $scope0_id) };
	let n = 0;
	const Label = { content: _content_resume("b1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<em>${_text_mark($scope1_id, "a", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)} ${_text_mark($scope1_id, "b", n, 2)}</em>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b2", $cg__input_label);
		_subscribe($n__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "b2"), "b3");
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.label) && _patch_subscribers($scope0_id, "b6", "f"), { f: input.label })]) };
	_html(`<button>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}`);
	_for_of(input.tags, (tag) => {
		const $scope2_id = _scope_id(), $fg__input_tags = _filled_guard($scope0_reason, 2);
		$fg__input_tags && _unfilled_if($scope0_reason, 3) && _patch_write($scope2_id, "xc", tag, !_server_guard($scope0_reason, 2));
		_dynamic_tag($scope2_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.card ? Card : "span", {
			label: tag,
			content: Label
		}, 9, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
		!$cg__input_tags__OR__input_card && _unfilled_if() && _patch_write($scope0_id, "wi", Card);
		!$cg__input_tags__OR__input_card && _unfilled_if() && _patch_write($scope0_id, "wk", Label);
		_patch_render($scope2_id, "b9", ((_filled_guard($scope0_reason, 3) ? " ^h" : "") + ($fg__input_tags ? " c" : "")).slice(1), $scope0_reason, 0);
		$wi__input_tags__OR__input_card && _scope($scope2_id, {
			c: _write_if($scope0_reason, 3) && _unfilled_if($scope0_reason, 0) && tag,
			_: _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "c", 1, 1, 1, 0, 0, "b7", $scope0_reason, 2);
	_script($scope0_id, "b0");
	$ui__input_tags__OR__input_card && _patch_write($scope0_id, "wi", Card, 1);
	$ui__input_tags__OR__input_card && _patch_write($scope0_id, "wk", Label, 1);
	$fg__input_card && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "b8", "h");
	_patch_let($scope0_id, "b5", n);
	_scope($scope0_id, {
		f: $wi__input_tags__OR__input_card && ($ui__input_tags__OR__input_card || _unfilled_if($scope0_reason, 1)) && input.label,
		h: _write_if($scope0_reason, 2) && $ui__input_tags__OR__input_card && input.card,
		i: $ui__input_tags__OR__input_card && Card,
		j: n,
		k: $ui__input_tags__OR__input_card && Label,
		l: _write_if($scope0_reason, 1) && $input_label__closures,
		o: $n__closures
	}) || (_filled_guard($scope0_reason, 1) && $ui__input_tags__OR__input_card && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "b6", "f"), $fg__input_card && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xh", input.card, !_server_guard($scope0_reason, 3)));
});

// template.marko
_shells({
	a: "a !a0;b%b ;<!><!><button class=c>c</button>",
	a2: [[
		["a5"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1), $fg__input_tags = _filled_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let card = true;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(134 | (_updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5));
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			rowsy_default({
				card,
				label: input.label,
				tags: input.tags
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a3");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a4");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	_html(`<button class=c>c</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "a3", "f");
	$fg__input_tags && $cg__input_show && _patch_render($scope0_id, "a4", "g");
	_patch_let($scope0_id, "a1", card);
	_scope($scope0_id, {
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label,
		g: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.tags,
		h: card
	}) || ($fg__input_label && $ui__input_show && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 1)), $fg__input_tags && $ui__input_show && _patch_write($scope0_id, "xg", input.tags, !_server_guard($scope0_reason, 2)));
}, 1);
