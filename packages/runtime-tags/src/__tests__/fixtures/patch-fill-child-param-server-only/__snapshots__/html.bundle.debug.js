// tags/card.marko
const $template$1 = "<a> </a>";
const $walks$1 = " D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko; D ;<a> </a>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<a${_attr("href", input.href, $scope0_id, "#a/0", $scope0_reason, 0)}>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</a>${_el_mark($scope0_id, "#a/0", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {}, "__tests__/tags/card.marko", 0);
});

// template.marko
const $template = "<ul></ul>";
const $walks = " b";
function link(data, id) {
	return `/?q=${data.q}&sel=${id}`;
}
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !; ;<ul></ul>",
	"__tests__/template.marko/shell#3": [[
		["__tests__/template.marko/setup/hovered#4"],
		["__tests__/template.marko/effect#0"],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => ` D/${_w0}&l`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<li>${_w0}</li>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const data = $global$1.data;
	let hovered = undefined;
	_html("<ul>");
	_for_of(data.items, (item) => {
		const $scope1_id = _scope_id();
		_patch_write($scope1_id, "PatchMarkedWrite:item_id", item?.id);
		_html(`<li${hovered === item.id ? " class=hovered" : ""}>`);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/1", 0);
		card_default({
			label: item.id,
			href: link(data, item.id)
		});
		_patch_child_end();
		_html(`</li>${_el_mark($scope1_id, "#li/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#0");
		_patch_render($scope1_id, "__tests__/template.marko/setup/hovered+item_id#5", "item_id");
		_scope($scope1_id, {
			item_id: item?.id,
			_: _scope_with_id($scope0_id),
			"#childScope/1": _existing_scope($childScope)
		}, "__tests__/template.marko", "7:4", { item_id: ["item.id", "7:8"] });
	}, 0, $scope0_id, "#ul/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3");
	_html(`</ul>${_el_mark($scope0_id, "#ul/0")}`);
	_fill_global_subscribe("__tests__/template.marko/global/$global_data#1", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "PatchWrite:data", data, 1);
	_patch_let($scope0_id, "__tests__/template.marko/fill/hovered#2", hovered);
	_scope($scope0_id, {
		data: _unfilled_if() && data,
		hovered
	}, "__tests__/template.marko", 0, {
		data: "4:8",
		hovered: "5:6"
	});
}, 1);
