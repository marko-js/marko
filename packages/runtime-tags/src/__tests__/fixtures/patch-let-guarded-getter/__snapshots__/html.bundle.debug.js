// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
function author(name) {
	return Object.defineProperty({
		name,
		loaded: false
	}, "posts", { get() {
		throw new Error("Not loaded");
	} });
}
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !;b%b%;<!><!><!><!>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 !;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let controlled = author(input.name);
	_if(() => {
		if (controlled.loaded) {
			const $scope2_id = _scope_id();
			_html(`<h1>${_text_mark($scope2_id, "#text/0", controlled.posts)}</h1>`);
			_scope($scope2_id, {}, "__tests__/template.marko", "9:2");
			return 0;
		} else {
			const $scope3_id = _scope_id();
			_html(`<h2>${_text_mark($scope3_id, "#text/0", controlled.name)}</h2>`);
			_scope($scope3_id, {}, "__tests__/template.marko", "12:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_if(() => {
		if (input.name) {
			const $scope1_id = _scope_id(), $scope1_page = _page_render();
			let created = author(input.name);
			_if(() => {
				if (created.loaded) {
					const $scope4_id = _scope_id();
					_html(`<p>${_text_mark($scope4_id, "#text/0", created.posts)}</p>`);
					_scope($scope4_id, {}, "__tests__/template.marko", "17:4");
					return 0;
				} else {
					const $scope5_id = _scope_id();
					_html(`<i>${_text_mark($scope5_id, "#text/0", created.name)}</i>`);
					_scope($scope5_id, {}, "__tests__/template.marko", "20:4");
					return 1;
				}
			}, $scope1_id, "#text/0", 1, 1, 0, 0, 1);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_name#4");
			_filled_guard($scope0_reason, 0) && ($scope1_page || _patch_let($scope1_id, "__tests__/template.marko/fill/created#3", {
				loaded: created?.loaded,
				posts: created?.posts,
				name: created?.name
			}));
			_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "15:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	$scope0_page || _patch_let($scope0_id, "__tests__/template.marko/fill/controlled#1", {
		loaded: controlled?.loaded,
		posts: controlled?.posts,
		name: controlled?.name
	}, 1, $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
