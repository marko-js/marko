// tags/card.marko
const $template = "<section><button>clear</button><!></section>";
const $walks = "D b%l";
const $setup = [[], ["b0"]];
_shells({ b: "b !b0;D b%;<section><button>clear</button><!></section>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_n = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let c = input.content;
	_html(`<section><button>clear</button>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 0) ? 0 : c, { n: input.n });
	_html("</section>");
	_script($scope0_id, "b0");
	!_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "b1", $fg__input_n && "f");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "b2", c);
	_scope($scope0_id, {
		f: input.n,
		g: _write_if($scope0_reason, 2) && c
	}) || $fg__input_n && _patch_write($scope0_id, "xf", input.n, !_server_guard($scope0_reason, 2));
});

// template.marko
const $Row_content__walks = "D%c%l";
const $Row_content__template = "<em><!> <!></em>";
_shells({
	a0: "a0",
	a: `a a>;${((_w0) => `/${_w0}&%c`)($Row_content__walks)};${((_w0) => `${_w0}<!><!>`)($Row_content__template)}`,
	a2: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0), $uf__input_items = _updates_from($scope0_reason, 1), $ui__input_items = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const Row = { content: _content_resume("a0", ({ n }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__n = _write_guard($scope1_reason, 0);
		_html(`<em>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 0)} ${_text_mark($scope1_id, "b", n, $wg__n * 2, $scope1_reason, 0)}</em>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a1", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "a1", $wg__input_label || $wg__n);
		$wg__input_label || $wg__n || _resume_branch($scope1_id);
	}, $scope0_id) };
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	Row.content({ n: 0 });
	_patch_child_end();
	_for_of(input.items, (i) => {
		const $scope2_id = _scope_id();
		_set_scope_reason($uf__input_items << 1 | $uf__input_items << 5);
		const $childScope2 = _peek_scope_id($scope2_id, "a", 1);
		card_default({
			content: Row,
			n: i
		});
		_patch_child_end();
		!_client_guard($scope0_reason, 1) && _unfilled_if() && _patch_write($scope0_id, "wg", Row);
		_scope($scope2_id, { a: _existing_scope($childScope2) });
	}, 0, $scope0_id, "b", 1, 1, 1, 0, 0, "a2", $scope0_reason, 1);
	$ui__input_items && _patch_write($scope0_id, "wg", Row, 1);
	_scope($scope0_id, {
		e: input.label,
		g: $ui__input_items && Row,
		h: _write_if($scope0_reason, 0) && $input_label__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a3", "e");
}, 1);
