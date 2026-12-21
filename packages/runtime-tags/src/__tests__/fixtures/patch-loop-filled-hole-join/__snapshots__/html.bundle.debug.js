// tags/feed-list.marko
const $template$1 = "<ul></ul>";
const $walks$1 = " b";
function link(data, id) {
	return `/?q=${data.q}&sel=${id}`;
}
const $setup$1 = [[]];
_shells({
	"__tests__/tags/feed-list.marko": "__tests__/tags/feed-list.marko !; ;<ul></ul>",
	"__tests__/tags/feed-list.marko/shell#2": "__tests__/tags/feed-list.marko/shell#2 __tests__/tags/feed-list.marko/setup/hovered#4!__tests__/tags/feed-list.marko/effect#0; D D ;<li><a> </a></li>"
});
var feed_list_default = _template("__tests__/tags/feed-list.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_items = _write_if($scope0_reason, 1), $fg__input_data = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let hovered = undefined;
	_html("<ul>");
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 1);
		$fg__input_items && _patch_write($scope1_id, "PatchMarkedWrite:item_id", item?.id, !_server_guard($scope0_reason, 1));
		_html(`<li${hovered === item.id ? " class=hovered" : ""}><a${_attr("href", link(input.data, item.id), $scope1_id, "#a/1", $scope0_reason, 0)}>${_text_mark($scope1_id, "#text/2", item.id, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</a>${_el_mark($scope1_id, "#a/1", _write_guard($scope0_reason, 0))}</li>${_el_mark($scope1_id, "#li/0")}`);
		_script($scope1_id, "__tests__/tags/feed-list.marko/effect#0");
		_patch_render($scope1_id, "__tests__/tags/feed-list.marko/setup/input_data+item_id#5", ((_filled_guard($scope0_reason, 2) ? " ^input_data" : "") + ($fg__input_items ? " item_id" : "")).slice(1), $scope0_reason, 0);
		_patch_render($scope1_id, "__tests__/tags/feed-list.marko/setup/hovered+item_id#6", $fg__input_items && "item_id");
		_scope($scope1_id, {
			item_id: item?.id,
			_: _scope_with_id($scope0_id)
		}, "__tests__/tags/feed-list.marko", "6:4", { item_id: ["item.id", "6:8"] });
	}, 0, $scope0_id, "#ul/0", 1, 1, 1, 0, 0, "__tests__/tags/feed-list.marko/shell#2", $scope0_reason, 1);
	_html(`</ul>${_el_mark($scope0_id, "#ul/0")}`);
	$fg__input_data && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/tags/feed-list.marko/setup/input_data#3", "input_data");
	_patch_let($scope0_id, "__tests__/tags/feed-list.marko/fill/hovered#1", hovered);
	_scope($scope0_id, {
		input_data: $wi__input_items && _unfilled_if($scope0_reason, 0) && input.data,
		hovered: $wi__input_items && hovered
	}, "__tests__/tags/feed-list.marko", 0, {
		input_data: ["input.data"],
		hovered: "4:6"
	}) || $fg__input_data && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_data", input.data, !_server_guard($scope0_reason, 2));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=toggle> </button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` D l/${_w0}&`)(" b");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/2>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` D l/${_w0}&`)(" b")};${((_w0) => `<button class=toggle> </button>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button class=toggle>${_text_mark($scope0_id, "#text/1", open ? "open" : "closed")}</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/2", 0);
	feed_list_default({
		items: input.items,
		data: input.data
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#1", open);
	_scope($scope0_id, {
		open,
		"#childScope/2": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
