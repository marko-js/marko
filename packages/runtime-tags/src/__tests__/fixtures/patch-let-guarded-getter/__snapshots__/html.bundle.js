// template.marko
function author(name) {
	return Object.defineProperty({
		name,
		loaded: false
	}, "posts", { get() {
		throw new Error("Not loaded");
	} });
}
_shells({
	a: "a !;b%b%;<!><!><!><!>",
	a2: "a2 !;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let controlled = author(input.name);
	_if(() => {
		if (controlled.loaded) {
			const $scope2_id = _scope_id();
			_html(`<h1>${_text_mark($scope2_id, "a", controlled.posts)}</h1>`);
			_scope($scope2_id, {});
			return 0;
		} else {
			const $scope3_id = _scope_id();
			_html(`<h2>${_text_mark($scope3_id, "a", controlled.name)}</h2>`);
			_scope($scope3_id, {});
			return 1;
		}
	}, $scope0_id, "a", 1, 1, 0, 0, 1);
	_if(() => {
		if (input.name) {
			const $scope1_id = _scope_id(), $scope1_page = _page_render();
			let created = author(input.name);
			_if(() => {
				if (created.loaded) {
					const $scope4_id = _scope_id();
					_html(`<p>${_text_mark($scope4_id, "a", created.posts)}</p>`);
					_scope($scope4_id, {});
					return 0;
				} else {
					const $scope5_id = _scope_id();
					_html(`<i>${_text_mark($scope5_id, "a", created.name)}</i>`);
					_scope($scope5_id, {});
					return 1;
				}
			}, $scope1_id, "a", 1, 1, 0, 0, 1);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a4");
			_filled_guard($scope0_reason, 0) && ($scope1_page || _patch_let($scope1_id, "a3", {
				loaded: created?.loaded,
				posts: created?.posts,
				name: created?.name
			}));
			_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	$scope0_page || _patch_let($scope0_id, "a1", {
		loaded: controlled?.loaded,
		posts: controlled?.posts,
		name: controlled?.name
	}, 1, $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
