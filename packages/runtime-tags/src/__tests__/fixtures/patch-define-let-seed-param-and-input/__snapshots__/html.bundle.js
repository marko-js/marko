// tags/card.marko
const $Row_content__walks = "D l";
const $Row_content__template = "<p> </p>";
const $template = $Row_content__template;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Row_content__walks);
const $setup = [["a>"]];
_shells({ b: `b a>;${((_w0) => `/${_w0}&`)($Row_content__walks)};${$Row_content__template}` });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_prefix = _updates_from($scope0_reason, 0), $wi__input_prefix = _write_if($scope0_reason, 0), $ui__input_first = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_prefix__closures = /* @__PURE__ */ new Set();
	const Row = { content: _content("b0", ({ label }) => {
		const $scope1_id = _scope_id(), $ui__input_prefix = _unfilled_if($scope0_reason, 0);
		const $scope1_reason = _scope_reason(), $uf__label = _updates_from($scope1_reason, 0), $fg__label = _filled_guard($scope1_reason, 0);
		let text = `${input.prefix} ${label}`;
		_html(`<p>${_text_mark($scope1_id, "a", text, 1, (($uf__input_prefix | $uf__label) & 1) << 1, 0)}</p>`);
		_unfilled_if(($uf__input_prefix | $uf__label) << 1, 0) && _client_guard($scope0_reason, 0) && _patch_subscribe($scope1_id, "b1");
		_patch_render($scope1_id, "b2", ((_filled_guard($scope0_reason, 0) ? " ^d" : "") + ($fg__label ? " d" : "")).slice(1), ($uf__input_prefix | $uf__label) << 1, 0);
		_subscribe(_unfilled_if(($uf__input_prefix | $uf__label) << 1, 0) && $wi__input_prefix && $input_prefix__closures, _scope($scope1_id, {
			d: $wi__input_prefix && ($ui__input_prefix || _unfilled_if($scope1_reason, 0)) && label,
			_: ($wi__input_prefix || _write_if($scope1_reason, 0)) && _scope_with_id($scope0_id)
		}), _client_guard(($uf__input_prefix | $uf__label) << 1, 0) && "b1") || $fg__label && $ui__input_prefix && _patch_write($scope1_id, "xd", label, !_server_guard($scope1_reason, 0));
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	Row.content({ label: input.first });
	_patch_child_end();
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 1) && ($ui__input_first || _unfilled_if($scope0_reason, 0)) && input.prefix,
		f: $wi__input_prefix && $input_prefix__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 0) && $ui__input_first && _patch_write($scope0_id, "xd", input.prefix, !_server_guard($scope0_reason, 0));
});

// template.marko
_shells({
	a: "a !a2; D l%;<button> </button><!><!>",
	a1: [[
		["a4"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_prefix = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let first = "x";
	_html(`<button>${_text_mark($scope0_id, "b", first)}</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(8 | _updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			card_default({
				prefix: input.prefix,
				first
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	_script($scope0_id, "a2");
	$fg__input_prefix && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a0", "g");
	_patch_let($scope0_id, "a3", first);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.prefix,
		h: first
	}) || $fg__input_prefix && $ui__input_show && _patch_write($scope0_id, "xg", input.prefix, !_server_guard($scope0_reason, 1));
}, 1);
