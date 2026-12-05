// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let page = input.page;
	const $nextFn = _resume_scoped(function() {
		page = page + 1;
	}, "__tests__/template.marko_0/nextFn2", $scope0_id);
	let [next, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#9/action");
	_html(`<a${_attr("href", `?page=${page + 1}`)}>Next</a>${_el_mark($scope0_id, "#a/0")}<p${pending ? " class=pending" : ""}>Page ${_text_mark($scope0_id, "#text/2", page, 2)}</p>${_el_mark($scope0_id, "#p/1")}`);
	_script($scope0_id, "__tests__/template.marko_0_next#10");
	_scope($scope0_id, {
		page,
		$nextFn,
		next
	}, "__tests__/template.marko", 0, {
		page: "1:8",
		$nextFn: 0,
		next: "2:10"
	});
}, 1);
