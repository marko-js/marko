// template.marko
const $template = "<ul></ul><button> </button>";
const $walks = " b D l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b D ;<ul></ul><button> </button>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3 !__tests__/template.marko/effect/item_attrs#1; D ;<li> </li>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<ul>");
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_html(`<li${_attrs(item.attrs, "#li/0", $scope1_id, "li", 0, $scope0_reason, 0)}>${_text_mark($scope1_id, "#text/1", item.id, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</li>${_el_mark($scope1_id, "#li/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect/item_attrs#1");
		_scope($scope1_id, {}, "__tests__/template.marko", "3:4", { "EventAttributes:#li/0": ["...item.attrs", "4:12"] });
	}, (item) => item.id, $scope0_id, "#ul/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3", $scope0_reason, 0);
	_html(`</ul>${_el_mark($scope0_id, "#ul/0")}<button>${_text_mark($scope0_id, "#text/2", count)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#2", count);
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
