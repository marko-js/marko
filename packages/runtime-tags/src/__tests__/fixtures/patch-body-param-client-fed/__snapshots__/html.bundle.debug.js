// tags/card.marko
const $template$2 = "<a> </a>";
const $walks$2 = " D l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko; D ;<a> </a>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<a${_attr("href", input.href, $scope0_id, "#a/0", $scope0_reason, 0)}>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</a>${_el_mark($scope0_id, "#a/0", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {}, "__tests__/tags/card.marko", 0);
});

// tags/list.marko
const $template$1 = "<button>add</button><button>rename</button><ul></ul>";
const $walks$1 = " b b b";
const $setup$1 = [[], ["__tests__/tags/list.marko/effect#0"]];
_shells({ "__tests__/tags/list.marko": "__tests__/tags/list.marko !__tests__/tags/list.marko/effect#0; b b ;<button>add</button><button>rename</button><ul></ul>" });
var list_default = _template("__tests__/tags/list.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_row = _write_if($scope0_reason, 0), $fg__input_row = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let items = [{
		id: "1",
		label: "one"
	}];
	_html(`<button>add</button>${_el_mark($scope0_id, "#button/0")}<button>rename</button>${_el_mark($scope0_id, "#button/1")}<ul>`);
	_for_of(items, (item) => {
		const $scope1_id = _scope_id();
		_html("<li>");
		_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.row, {
			id: item.id,
			label: item.label
		});
		_html("</li>");
		_patch_render($scope1_id, "__tests__/tags/list.marko/setup/input_row+item_id+item_label#3", _filled_guard($scope0_reason, 0) && "^input_row");
		_scope($scope1_id, {
			item_id: $wi__input_row && item?.id,
			item_label: $wi__input_row && item?.label
		}, "__tests__/tags/list.marko", "5:4", {
			item_id: ["item.id", "5:8"],
			item_label: ["item.label", "5:8"]
		});
	}, 0, $scope0_id, "#ul/2", 1, 1, 1, "</ul>", 1);
	_script($scope0_id, "__tests__/tags/list.marko/effect#0");
	$fg__input_row && _patch_render($scope0_id, "__tests__/tags/list.marko/setup/input_row#2", "input_row");
	_patch_let($scope0_id, "__tests__/tags/list.marko/fill/items#1", items);
	_scope($scope0_id, {
		input_row: input.row,
		items
	}, "__tests__/tags/list.marko", 0, {
		input_row: ["input.row"],
		items: "1:6"
	}) || $fg__input_row && _patch_write($scope0_id, "PatchMarkedWrite:input_row", input.row, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<p> </p>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&D l`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&D l`)($walks$1)};${((_w0) => `${_w0}<p> </p>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(0);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/0", 1);
	list_default({ row: attrTag({ content: _content_resume("__tests__/template.marko/content#0", (r) => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		card_default({
			label: r.label,
			href: `/x/${r.id}`
		});
		_patch_child_end();
		_write_if($scope1_reason, 0) && _scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "2:4");
	}, $scope0_id) }) });
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "#text/1", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope2) }, "__tests__/template.marko", 0);
}, 1);
