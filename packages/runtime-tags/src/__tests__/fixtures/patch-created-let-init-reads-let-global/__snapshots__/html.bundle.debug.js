// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 !__tests__/template.marko/effect#0; b D ;<span></span><button> </button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let x = 1;
			let y = x + $global$1.n;
			_html(`<span></span>${_el_mark($scope1_id, "#span/0")}<button>${_text_mark($scope1_id, "#text/2", x)}</button>${_el_mark($scope1_id, "#button/1")}`);
			_fill_global_subscribe("__tests__/template.marko/global/$global_n#3", $scope1_id, 1);
			_script($scope1_id, "__tests__/template.marko/effect#0");
			_script($scope1_id, "__tests__/template.marko/effect/y#1");
			_patch_let($scope1_id, "__tests__/template.marko/fill/x#4", x);
			_scope($scope1_id, {
				x,
				y
			}, "__tests__/template.marko", "1:2", {
				x: "2:8",
				y: "3:8"
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
