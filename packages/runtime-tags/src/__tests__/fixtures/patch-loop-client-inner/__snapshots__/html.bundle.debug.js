// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b ;<main><!><button>+</button></main>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 __tests__/template.marko/setup/items#3; ;<ul></ul>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let items = ["a"];
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html("<ul>");
			_for_of(items, (item) => {
				const $scope2_id = _scope_id();
				_html(`<li>${_text_mark($scope2_id, "#text/0", item)}</li>`);
				_scope($scope2_id, {}, "__tests__/template.marko", "5:8");
			}, 0, $scope1_id, "#ul/0", 1, 1, 1, "</ul>", 1);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/items#1", items);
	_scope($scope0_id, { items }, "__tests__/template.marko", 0, { items: "1:6" });
}, 1);
