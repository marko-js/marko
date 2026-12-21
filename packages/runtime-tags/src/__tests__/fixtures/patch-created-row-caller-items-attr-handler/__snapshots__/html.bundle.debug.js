// tags/navlist.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/navlist.marko": "__tests__/tags/navlist.marko;b%;<!><!><!>",
	"__tests__/tags/navlist.marko/shell#1": "__tests__/tags/navlist.marko/shell#1 !__tests__/tags/navlist.marko/effect#0; D ;<a class=link> </a>"
});
var navlist_default = _template("__tests__/tags/navlist.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_path = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 1);
		$fg__input_items && _patch_write($scope1_id, "PatchMarkedWrite:item_href", item?.href, !_server_guard($scope0_reason, 1));
		const active = item.href === input.path;
		_html(`<a${_attr_class_items("link", { active }, $scope1_id, "#a/0", $scope0_reason, 0)}${_attr("href", item.href, $scope1_id, "#a/0", $scope0_reason, 1)}>${_text_mark($scope1_id, "#text/1", item.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</a>${_el_mark($scope1_id, "#a/0")}`);
		_script($scope1_id, "__tests__/tags/navlist.marko/effect#0");
		_patch_render($scope1_id, "__tests__/tags/navlist.marko/setup/input_path+item_href#3", ((_filled_guard($scope0_reason, 2) ? " ^input_path" : "") + ($fg__input_items ? " item_href" : "")).slice(1), $scope0_reason, 0);
		_scope($scope1_id, {
			item_href: item?.href,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
		}, "__tests__/tags/navlist.marko", "1:2", { item_href: ["item.href", "1:6"] });
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/navlist.marko/shell#1", $scope0_reason, 1);
	$fg__input_path && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/tags/navlist.marko/setup/input_path#2", "input_path");
	_scope($scope0_id, { input_path: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 0) && input.path }, "__tests__/tags/navlist.marko", 0, { input_path: ["input.path"] }) || $fg__input_path && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_path", input.path, !_server_guard($scope0_reason, 2));
});

// template.marko
const $template = "<!><!><button class=add>add</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b ;<!><!><button class=add>add</button>",
	"__tests__/template.marko/shell#2": [[
		["__tests__/template.marko/setup/items#4"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_path = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let items = [{
		href: "/a",
		label: "A"
	}];
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(14 | _updates_from($scope0_reason, 1) << 5);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			navlist_default({
				items,
				path: input.path
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_path#3");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	_html(`<button class=add>add</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_path && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_path#3", "input_path");
	_patch_let($scope0_id, "__tests__/template.marko/fill/items#1", items);
	_scope($scope0_id, {
		input_path: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.path,
		items
	}, "__tests__/template.marko", 0, {
		input_path: ["input.path"],
		items: "1:6"
	}) || $fg__input_path && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_path", input.path, !_server_guard($scope0_reason, 1));
}, 1);
