// tags/card.marko
const $template = "<div class=card><h2> </h2><p> </p><button class=t> </button></div>";
const $walks = "E lD l D m";
const $setup$1 = [[], ["b0"]];
_shells({ b: "b !b0;E lD l D ;<div class=card><h2> </h2><p> </p><button class=t> </button></div>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<div class=card><h2>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h2><p>${_text_mark($scope0_id, "b", input.note, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p><button class=t>${_text_mark($scope0_id, "d", "show")}</button>${_el_mark($scope0_id, "c")}</div>`);
	_script($scope0_id, "b0");
	_patch_let($scope0_id, "b1", open);
	_scope($scope0_id, { i: open });
});

// template.marko
const $setup = [
	[],
	["a2"],
	["a>", $setup$1]
];
_shells({
	a: [$setup, `;${((_w0) => `D/${_w0}&%b D m`)($walks)};${((_w0) => `<main>${_w0}<!><button id=c> </button></main>`)($template)}`],
	a1: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_more = _updates_from($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_more = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<main>");
	_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 3) << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	card_default(input.props);
	_patch_child_end();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_more << 1 | $uf__input_more << 3);
			const $childScope2 = _peek_scope_id($scope1_id, "a", 1);
			card_default({
				title: "fixed",
				...input.more
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope2)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	_html(`<button id=c>${_text_mark($scope0_id, "d", count)}</button>${_el_mark($scope0_id, "c")}</main>`);
	_script($scope0_id, "a2");
	$fg__input_more && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a0", "i");
	_patch_let($scope0_id, "a3", count);
	_scope($scope0_id, {
		i: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.more,
		j: count,
		a: _existing_scope($childScope)
	}) || $fg__input_more && $ui__input_show && _patch_write($scope0_id, "xi", input.more, !_server_guard($scope0_reason, 1));
}, 1);
