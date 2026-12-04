// template.marko
const $template = "<a>Next</a><p>Page <!></p><p class=status> </p><!><!>";
const $walks = " bDb%lD l%c";
const $setup = [[[
	"PatchTryBody:#text/3",
	"__tests__/template.marko_1*content",
	"",
	"__tests__/template.marko_2*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D ;<ul> </ul>",
	"__tests__/template.marko_1_#text#0/await": "__tests__/template.marko_1_#text#0/await;D ;<ul> </ul>",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_3*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, "; bDb%lD l%;<a>Next</a><p>Page <!></p><p class=status> </p><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_books = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_books__closures = new Set();
	let page = input.page;
	let status = input.status;
	_html(`<a${_attr("href", `?page=${page + 1}`)}>Next</a>${_el_mark($scope0_id, "#a/0")}<p>Page ${_text_mark($scope0_id, "#text/1", page, 2)}</p><p class=status>${_text_mark($scope0_id, "#text/2", status)}</p>`);
	_try($scope0_id, "#text/3", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.books, (books) => {
			const $scope3_id = _scope_id();
			_html(`<ul>${_text_mark($scope3_id, "#text/0", books, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</ul>`);
			_scope($scope3_id, {}, "__tests__/template.marko", "10:4");
		}, 1, 2, 1, 0, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_books#0:8/subscribe", 1);
		$wi__input_books && _subscribe(_unfilled_if($scope0_reason, 2) && $input_books__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "9:2"), _client_guard($scope0_reason, 2) && "__tests__/template.marko_1_input_books#0:8/subscribe", 0);
		$wi__input_books && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("<i>skeleton</i>");
	}, void 0, "__tests__/template.marko_2*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_page#9/fill", page, 1, $scope0_reason, 0);
	_patch_let($scope0_id, "__tests__/template.marko_0_status#11/fill", status, 1, $scope0_reason, 1);
	_scope($scope0_id, {
		page,
		status,
		"ClosureScopes:input_books/13": $wi__input_books && _unfilled_if($scope0_reason, 2) && $input_books__closures
	}, "__tests__/template.marko", 0, {
		page: "1:8",
		status: "2:8"
	});
}, 1);
