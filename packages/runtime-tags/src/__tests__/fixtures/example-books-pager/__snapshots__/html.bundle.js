// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let page = input.page;
	const $nextFn = _resume_scoped(function() {
		page = page + 1;
	}, "a0", $scope0_id);
	let [next, pending] = _action($scope0_id, "a1");
	_html(`<a${_attr("href", `?page=${page + 1}`)}>Next</a>${_el_mark($scope0_id, "a")}<p${pending ? " class=pending" : ""}>Page ${_text_mark($scope0_id, "c", page, 2)}</p>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a2");
	_scope($scope0_id, {
		g: page,
		i: $nextFn,
		k: next
	});
}, 1);
