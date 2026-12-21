// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 !__tests__/template.marko/effect#0; D l ;<span> </span><button>go</button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let x = 1;
			let y = x;
			_html(`<span>${_text_mark($scope1_id, "#text/1", x, 1, 0, 0)}</span>${_el_mark($scope1_id, "#span/0")}<button>go</button>${_el_mark($scope1_id, "#button/2")}`);
			_script($scope1_id, "__tests__/template.marko/effect#0");
			_script($scope1_id, "__tests__/template.marko/effect/y#1");
			_patch_let($scope1_id, "__tests__/template.marko/fill/y#3", y);
			_scope($scope1_id, { y }, "__tests__/template.marko", "1:2", { y: "3:8" });
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
