// tags/price-card.marko
const $template = "<div><h2> </h2><button class=bump>+</button></div>";
const $walks = "E l l";
const $setup$1 = [[], ["b0"]];
_shells({ b: "b !b0;E l ;<div><h2> </h2><button class=bump>+</button></div>" });
_stateful_return("b");
var price_card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let qty = 1;
	const $return = qty;
	_html(`<div><h2>${_text_mark($scope0_id, "a", input.label + " x1")}</h2><button class=bump>+</button>${_el_mark($scope0_id, "b")}</div>`);
	_script($scope0_id, "b0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b1", $fg__input_label && "e");
	_patch_let($scope0_id, "b2", qty);
	_scope($scope0_id, {
		e: input.label,
		f: qty
	}) || $fg__input_label && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 0));
	return $return;
});

// template.marko
const $setup = [
	[],
	["a1"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `0${_w0}&E l l`)($walks)};${((_w0) => `${_w0}<main><h1> </h1><button class=read>read</button></main>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0, 1);
	let card = price_card_default({ label: input.label });
	_var($scope0_id, "b", $childScope, "a0");
	_patch_child_end();
	_html(`<main><h1>${_text_mark($scope0_id, "c", input.title, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</h1><button class=read>read</button>${_el_mark($scope0_id, "d")}</main>`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		i: card,
		a: _existing_scope($childScope)
	});
}, 1);
