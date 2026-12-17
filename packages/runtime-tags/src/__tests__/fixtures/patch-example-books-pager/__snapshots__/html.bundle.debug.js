// template.marko
const $template = "<a>Next</a><p>Page <!></p>";
const $walks = " b Db%l";
const $setup = [[], ["__tests__/template.marko_0_next#10"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0_next#10; b Db%;<a>Next</a><p>Page <!></p>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let page = input.page;
	const $nextFn = _resume_scoped(function() {
		page = page + 1;
	}, "__tests__/template.marko_0/nextFn2", $scope0_id);
	let [next, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#9/action");
	_html(`<a${_attr("href", `?page=${page + 1}`)}>Next</a>${_el_mark($scope0_id, "#a/0")}<p${pending ? " class=pending" : ""}>Page ${_text_mark($scope0_id, "#text/2", page, 2)}</p>${_el_mark($scope0_id, "#p/1")}`);
	_script($scope0_id, "__tests__/template.marko_0_next#10");
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchWrite:input_page", input.page, 1);
	_patch_let($scope0_id, "__tests__/template.marko_0_page#6/fill", page, 1, $scope0_reason, 0);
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
