// template.marko
const $List_content__walks = " b b";
const $List_content__template = "<ul></ul><button class=add>+</button>";
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>toggle</button>`)($List_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($List_content__walks);
const $setup = [[], ["#childScope/0>__tests__/template.marko/effect#2", "__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": `__tests__/template.marko !#childScope/0>__tests__/template.marko/effect#2 __tests__/template.marko/effect#0;${((_w0) => `/${_w0}& b`)($List_content__walks)};${((_w0) => `${_w0}<button class=toggle>toggle</button>`)($List_content__template)}` });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let on = true;
	const List = { content: _content("__tests__/template.marko/content#1", ({ selected, flag }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $fg__selected2 = _filled_guard($scope1_reason, 1);
		let rows = [
			{ id: 1 },
			{ id: 2 },
			{ id: 3 }
		];
		_html("<ul>");
		_for_of(rows, (row) => {
			const $scope2_id = _scope_id(), $fg__selected = _filled_guard($scope1_reason, 1);
			_html(`<li>${_escape(row.id)}</li>${_el_mark($scope2_id, "#li/0")}`);
			_script($scope2_id, "__tests__/template.marko/effect/selected+flag#3", 1, $fg__selected && 2, $fg__selected && "^selected", "__tests__/template.marko/setup/selected+flag#8", $scope1_reason, 0);
			_scope($scope2_id, { "#LoopKey": row?.id }, "__tests__/template.marko", "5:6", { "#LoopKey": ["row.id", "5:10"] });
		}, "id", $scope1_id, "#ul/0", 1, 1, 1, "</ul>", 1);
		_html(`<button class=add>+</button>${_el_mark($scope1_id, "#button/1")}`);
		_script($scope1_id, "__tests__/template.marko/effect#2");
		$fg__selected2 && _patch_render($scope1_id, "__tests__/template.marko/setup/selected#6", "selected");
		_patch_let($scope1_id, "__tests__/template.marko/fill/rows#5", rows);
		_scope($scope1_id, {
			selected,
			flag,
			rows
		}, "__tests__/template.marko", "2:2", {
			selected: "2:16",
			flag: "2:26",
			rows: "3:8"
		}) || $fg__selected2 && _patch_write($scope1_id, "PatchMarkedWrite:selected", selected, !_server_guard($scope1_reason, 1));
	}, $scope0_id) };
	_set_scope_reason(38 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	List.content({
		selected: input.sel,
		flag: on
	});
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/on#4", on);
	_scope($scope0_id, {
		on,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { on: "1:6" });
}, 1);
