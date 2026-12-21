// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b ;<main><!><button>+</button></main>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 __tests__/template.marko/setup/count#3;D ;<p> </p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_items = _server_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<main>");
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 0);
		$fg__input_items && _patch_write($scope1_id, "PatchMarkedWrite:name", item.name, !$sg__input_items);
		$fg__input_items && _patch_write($scope1_id, "PatchMarkedWrite:item_id", item.id, !$sg__input_items);
		_html(`<p>${_text_mark($scope1_id, "#text/0", item.name + "/" + item.id + "#" + count)}</p>`);
		_patch_render($scope1_id, "__tests__/template.marko/setup/count+name+item_id#4", (($fg__input_items ? " name" : "") + ($fg__input_items ? " item_id" : "")).slice(1));
		_scope($scope1_id, {
			name: item.name,
			item_id: item.id,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "3:4", {
			name: "4:14",
			item_id: ["item.id", "3:8"]
		});
	}, (item) => item.id, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#2", $scope0_reason, 0);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
