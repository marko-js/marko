// tags/feed-list.marko
const $template = "<ul></ul>";
function link(data, id) {
	return `/?q=${data.q}&sel=${id}`;
}
const $setup$1 = [[]];
_shells({
	b: "b !; ;<ul></ul>",
	b3: "b3 b6!b0; D D ;<li><a> </a></li>"
});
var feed_list_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_items = _write_if($scope0_reason, 1), $fg__input_data = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let hovered = void 0;
	_html("<ul>");
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 1);
		$fg__input_items && _patch_write($scope1_id, "xf", item?.id, !_server_guard($scope0_reason, 1));
		_html(`<li${hovered === item.id ? " class=hovered" : ""}><a${_attr("href", link(input.data, item.id), $scope1_id, "b", $scope0_reason, 0)}>${_text_mark($scope1_id, "c", item.id, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</a>${_el_mark($scope1_id, "b", _write_guard($scope0_reason, 0))}</li>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "b0");
		_patch_render($scope1_id, "b1", ((_filled_guard($scope0_reason, 2) ? " ^e" : "") + ($fg__input_items ? " f" : "")).slice(1), $scope0_reason, 0);
		_patch_render($scope1_id, "b2", $fg__input_items && "f");
		_scope($scope1_id, {
			f: item?.id,
			_: _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "b3", $scope0_reason, 1);
	_html(`</ul>${_el_mark($scope0_id, "a")}`);
	$fg__input_data && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "b4", "e");
	_patch_let($scope0_id, "b5", hovered);
	_scope($scope0_id, {
		e: $wi__input_items && _unfilled_if($scope0_reason, 0) && input.data,
		f: $wi__input_items && hovered
	}) || $fg__input_data && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.data, !_server_guard($scope0_reason, 2));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` D l/${_w0}&`)(" b")};${((_w0) => `<button class=toggle> </button>${_w0}`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button class=toggle>${_text_mark($scope0_id, "b", "closed")}</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5);
	const $childScope = _peek_scope_id($scope0_id, "c", 0);
	feed_list_default({
		items: input.items,
		data: input.data
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", open);
	_scope($scope0_id, {
		h: open,
		c: _existing_scope($childScope)
	});
}, 1);
