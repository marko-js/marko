// tags/list.marko
const $template$2 = "<button>toggle</button><!><!>";
const $walks$2 = " b%c";
const $setup$2 = [[], ["__tests__/tags/list.marko/effect#0"]];
_shells({
	"__tests__/tags/list.marko": "__tests__/tags/list.marko !__tests__/tags/list.marko/effect#0; b%;<button>toggle</button><!><!>",
	"__tests__/tags/list.marko/shell#2": "__tests__/tags/list.marko/shell#2 __tests__/tags/list.marko/setup/open#3;b%;<!><!><!>"
});
var list_default = _template("__tests__/tags/list.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_for_of(input.item, (item) => {
		const $scope1_id = _scope_id(), $fg__input_item = _filled_guard($scope0_reason, 0);
		$fg__input_item && _patch_write($scope1_id, "PatchMarkedWrite:item_content", item?.content, !_server_guard($scope0_reason, 0));
		_if(() => {
			if (open) {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : item.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
				_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "__tests__/tags/list.marko/setup/item_content#4");
				_scope($scope2_id, {}, "__tests__/tags/list.marko", "4:4");
				return 0;
			}
		}, $scope1_id, "#text/0");
		$fg__input_item && _patch_render($scope1_id, "__tests__/tags/list.marko/setup/item_content#4", "item_content");
		_scope($scope1_id, {
			item_content: item?.content,
			_: _scope_with_id($scope0_id)
		}, "__tests__/tags/list.marko", "3:2", { item_content: ["item.content", "3:6"] });
	}, 0, $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/tags/list.marko/shell#2", $scope0_reason, 0);
	_script($scope0_id, "__tests__/tags/list.marko/effect#0");
	_patch_let($scope0_id, "__tests__/tags/list.marko/fill/open#1", open);
	_scope($scope0_id, { open }, "__tests__/tags/list.marko", 0, { open: "1:6" });
});

// tags/plain.marko
const $template$1 = "<p>plain</p>";
const $walks$1 = "b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/plain.marko": "__tests__/tags/plain.marko,<p>plain</p>" });
var plain_default = _template("__tests__/tags/plain.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<p>plain</p>");
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_plain__OR__input_labels = _unfilled_if($scope0_reason, 0), $fg__input_plain = _filled_guard($scope0_reason, 1), $fg__input_labels = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $item;
	forOf(input.labels, (label) => $item = attrTags($item, { content: _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "#text/0", label, 1, 4, 0)}</em>`);
		_scope($scope1_id, {}, "__tests__/template.marko", "5:6");
	}, $scope0_id, () => [{ label }]) }));
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.plain ? plain_default : list_default, { item: $item }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_plain+input_labels#1", (($fg__input_plain ? " input_plain" : "") + ($fg__input_labels ? " input_labels" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_plain: _write_if($scope0_reason, 2) && $ui__input_plain__OR__input_labels && input.plain,
		input_labels: _write_if($scope0_reason, 1) && $ui__input_plain__OR__input_labels && input.labels
	}, "__tests__/template.marko", 0, {
		input_plain: ["input.plain"],
		input_labels: ["input.labels"]
	}) || ($fg__input_plain && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_plain", input.plain, !_server_guard($scope0_reason, 1)), $fg__input_labels && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_labels", input.labels, !_server_guard($scope0_reason, 2)));
}, 1);
