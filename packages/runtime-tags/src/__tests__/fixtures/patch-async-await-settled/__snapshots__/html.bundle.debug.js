// template.marko
const $template = "<main><h1> </h1><!><button>Count <!></button></main>";
const $walks = "E l%b Db%m";
const $setup = [[["PatchAwaitBody:#text/1", "__tests__/template.marko/shell#2"]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2;D ;<em> </em>",
	"__tests__/template.marko": [$setup, ";E l%b Db%;<main><h1> </h1><!><button>Count <!></button></main>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<main><h1>${_text_mark($scope0_id, "#text/0", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_await($scope0_id, "#text/1", input.promise, (value) => {
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "#text/0", value, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</em>`);
		_scope($scope1_id, {}, "__tests__/template.marko", "4:4");
	}, 1, 0, 1, $scope0_reason, 1);
	_html(`<button>Count ${_text_mark($scope0_id, "#text/3", count, 2)}</button>${_el_mark($scope0_id, "#button/2")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
