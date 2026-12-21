// template.marko
const $template = "<ul></ul>";
const $walks = " b";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko; ;<ul></ul>",
	"__tests__/template.marko/shell#1": "__tests__/template.marko/shell#1;D%b%;<li><!><!></li>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 !__tests__/template.marko/effect#0;D l ;<span> </span><button>note</button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<ul>");
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_html(`<li>${_text_mark($scope1_id, "#text/0", item.label, $wg__input_items, $scope0_reason, 0)}`);
		_if(() => {
			if (item.detailed) {
				const $scope2_id = _scope_id();
				let notes = 0;
				_html(`<span>${_text_mark($scope2_id, "#text/0", notes)}</span><button>note</button>${_el_mark($scope2_id, "#button/1")}`);
				_script($scope2_id, "__tests__/template.marko/effect#0");
				_patch_let($scope2_id, "__tests__/template.marko/fill/notes#3", notes);
				_scope($scope2_id, { notes }, "__tests__/template.marko", "5:8", { notes: "6:14" });
				return 0;
			}
		}, $scope1_id, "#text/1", 1, $wg__input_items, 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
		_html("</li>");
		_scope($scope1_id, {}, "__tests__/template.marko", "2:4");
	}, "id", $scope0_id, "#ul/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#1", $scope0_reason, 0);
	_html(`</ul>${_el_mark($scope0_id, "#ul/0")}`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
