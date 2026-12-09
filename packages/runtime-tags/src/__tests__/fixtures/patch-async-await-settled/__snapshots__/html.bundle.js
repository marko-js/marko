// template.marko
const $setup = [[["Pb", "a2"]], ["a0"]];
_shells({
	a2: "a2;D ;<em> </em>",
	a: [$setup, ";E l%b Db%;<main><h1> </h1><!><button>Count <!></button></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<main><h1>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_await($scope0_id, "b", input.promise, (value) => {
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "a", value, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</em>`);
		_scope($scope1_id, {});
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_html(`<button>Count ${_text_mark($scope0_id, "d", count, 2)}</button>${_el_mark($scope0_id, "c")}</main>`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", count);
	_scope($scope0_id, { i: count });
}, 1);
