// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let data = input.data;
	let verified = "?";
	_html(`<button class=child>child:${_text_mark($scope0_id, "#text/1", verified, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/child.marko/effect#0");
	_scope($scope0_id, {
		input,
		data
	}, "__tests__/child.marko", 0, {
		input: 0,
		data: "6:6"
	});
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let shared = { value: 1 };
	let count = 0;
	_html(`<button class=main>main:${_text_mark($scope0_id, "#text/1", count, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	$Child_withLoadAssets({
		data: shared,
		report: _resume_scoped(function(o) {
			return o === shared;
		}, "__tests__/template.marko/fn/$report#0", $scope0_id)
	});
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		shared,
		count
	}, "__tests__/template.marko", 0, {
		shared: "3:6",
		count: "4:6"
	});
}, 1);
