// tags/card.marko
const $template$1 = "<a> </a>";
const $walks = " D l";
const $setup$2 = [[]];
_shells({ b: "b; D ;<a> </a>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<a${_attr("href", input.href, $scope0_id, "a", $scope0_reason, 0)}>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</a>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {});
});

// tags/feed-list.marko
const $template = "<ul></ul>";
function link(data, id) {
	return `/?q=${data.q}&sel=${id}`;
}
const $setup$1 = [[]];
_shells({
	c: "c !; ;<ul></ul>",
	c3: [[
		["c6"],
		["c0"],
		["b>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => ` D/${_w0}&l`)($walks)};${/*@__PURE__*/ ((_w0) => `<li>${_w0}</li>`)($template$1)}`]
});
var feed_list_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_items = _write_if($scope0_reason, 1), $fg__input_data = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let hovered = void 0;
	_html("<ul>");
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 1);
		$fg__input_items && _patch_write($scope1_id, "xe", item?.id, !_server_guard($scope0_reason, 1));
		_html(`<li${hovered === item.id ? " class=hovered" : ""}>`);
		_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3);
		const $childScope = _peek_scope_id($scope1_id, "b", 0);
		card_default({
			label: item.id,
			href: link(input.data, item.id)
		});
		_patch_child_end();
		_html(`</li>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "c0");
		_patch_render($scope1_id, "c1", ((_filled_guard($scope0_reason, 2) ? " ^e" : "") + ($fg__input_items ? " e" : "")).slice(1), $scope0_reason, 0);
		_patch_render($scope1_id, "c2", $fg__input_items && "e");
		_scope($scope1_id, {
			e: item?.id,
			_: _scope_with_id($scope0_id),
			b: _existing_scope($childScope)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "c3", $scope0_reason, 1);
	_html(`</ul>${_el_mark($scope0_id, "a")}`);
	$fg__input_data && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "c4", "e");
	_patch_let($scope0_id, "c5", hovered);
	_scope($scope0_id, {
		e: $wi__input_items && _unfilled_if($scope0_reason, 0) && input.data,
		f: $wi__input_items && hovered
	}) || $fg__input_data && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.data, !_server_guard($scope0_reason, 2));
});

// template.marko
const $setup = [
	[],
	["a1"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&%c`)(" b")};${((_w0) => `<button>toggle</button>${_w0}<!><!>`)($template)}`] });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const data = $global().data;
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	feed_list_default({
		items: data.items,
		data
	});
	_patch_child_end();
	_if(() => {}, $scope0_id, "c", 1, 1, 0, 0, 1);
	_fill_global_subscribe("a0", $scope0_id);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", open);
	_scope($scope0_id, {
		f: open,
		b: _existing_scope($childScope)
	});
}, 1);
