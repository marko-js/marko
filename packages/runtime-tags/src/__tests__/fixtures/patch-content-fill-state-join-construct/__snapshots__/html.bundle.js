// tags/frame.marko
const $template$1 = "<div><!></div>";
const $setup$1 = [[]];
_shells({ c: "c;D%;<div><!></div>" });
var frame_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// tags/card.marko
const $template = /*@__PURE__*/ ((_w0) => `<section><h2> </h2>${_w0}</section>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `E l/${_w0}&l`)("D%l");
const $setup = [
	[],
	[],
	["b>", $setup$1]
];
_shells({ b: [$setup, `;${((_w0) => `E l/${_w0}&l`)("D%l")};${((_w0) => `<section><h2> </h2>${_w0}</section>`)($template$1)}`] });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<section><h2>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h2>`);
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	frame_default({ content: input.content });
	_patch_child_end();
	_html("</section>");
	_scope($scope0_id, { b: _existing_scope($childScope) });
});

// template.marko
_shells({
	a3: "a3 a2;D%c%c%;<span><!>/<!>/<!></span>",
	a: "a !a5;D%b ;<main><!><button>+</button></main>",
	a4: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_p = _client_guard($scope0_reason, 0), $cg__input_items = _client_guard($scope0_reason, 1), $ui__input_items = _unfilled_if($scope0_reason, 1), $ui__input_p = _unfilled_if($scope0_reason, 0), $wi__input_items = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $count__closures = /* @__PURE__ */ new Set();
	let $p_name__closures;
	let count = 0;
	const p = input.p;
	_html("<main>");
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		$p_name__closures ||= /* @__PURE__ */ new Set();
		const $for_content__item_id__closures = /* @__PURE__ */ new Set();
		_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		card_default({
			title: item.title,
			content: _content("a3", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`<span>${_text_mark($scope2_id, "a", p.name, _write_guard($scope0_reason, 0), $scope0_reason, 0)}/${_text_mark($scope2_id, "b", count, 2)}/${_text_mark($scope2_id, "c", item.id, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</span>`);
				$cg__input_p && _patch_render($scope2_id, "a0");
				$cg__input_items && _patch_render($scope2_id, "a1");
				_subscribe(_unfilled_if($scope0_reason, 1) && $for_content__item_id__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $p_name__closures, _subscribe($count__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "a2"), $cg__input_p && "a0"), $cg__input_items && "a1");
			}, $scope1_id, 0)
		});
		_patch_child_end();
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			l: $wi__input_items && _unfilled_if($scope0_reason, 1) && $for_content__item_id__closures,
			a: _existing_scope($childScope)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "a4", $scope0_reason, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a5");
	_patch_let($scope0_id, "a7", count);
	_scope($scope0_id, {
		g: count,
		i: $wi__input_items && ($ui__input_items || $ui__input_p) && p?.name,
		j: $count__closures,
		k: _write_if($scope0_reason, 0) && ($ui__input_p || $ui__input_items) && $p_name__closures
	}) || _filled_guard($scope0_reason, 0) && $ui__input_items && _patch_write($scope0_id, "xi", p?.name, !_server_guard($scope0_reason, 0)) && $cg__input_items && _patch_subscribers($scope0_id, "a6", "i");
}, 1);
