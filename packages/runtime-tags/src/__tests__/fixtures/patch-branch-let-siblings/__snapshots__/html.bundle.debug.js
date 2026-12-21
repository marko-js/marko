// template.marko
const $template = "<main><h1> </h1><!><!></main>";
const $walks = "E l%b%l";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;E l%b%;<main><h1> </h1><!><!></main>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 !__tests__/template.marko/effect#0;Db%l ;<p class=pa>A <!></p><button class=ba>+</button>",
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4 !__tests__/template.marko/effect#1;Db%l ;<p class=pb>B <!></p><button class=bb>+</button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<main><h1>${_text_mark($scope0_id, "#text/0", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_if(() => {
		if (input.a) {
			const $scope1_id = _scope_id();
			let x = 0;
			_html(`<p class=pa>A ${_text_mark($scope1_id, "#text/0", x, 2)}</p><button class=ba>+</button>${_el_mark($scope1_id, "#button/1")}`);
			_script($scope1_id, "__tests__/template.marko/effect#0");
			_patch_let($scope1_id, "__tests__/template.marko/fill/x#3", x);
			_scope($scope1_id, { x }, "__tests__/template.marko", "3:4", { x: "4:10" });
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 1);
	_if(() => {
		if (input.b) {
			const $scope2_id = _scope_id();
			let y = 10;
			_html(`<p class=pb>B ${_text_mark($scope2_id, "#text/0", y, 2)}</p><button class=bb>+</button>${_el_mark($scope2_id, "#button/1")}`);
			_script($scope2_id, "__tests__/template.marko/effect#1");
			_patch_let($scope2_id, "__tests__/template.marko/fill/y#5", y);
			_scope($scope2_id, { y }, "__tests__/template.marko", "8:4", { y: "9:10" });
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko/shell#4"], $scope0_reason, 2);
	_html("</main>");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
